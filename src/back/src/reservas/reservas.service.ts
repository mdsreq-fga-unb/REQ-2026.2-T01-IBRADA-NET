import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { BookingStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  centsToDecimalString,
  centsToFormattedBrl,
  decimalStringToCents,
} from '../experiencias/utils/currency.util.js';
import { CreateReservaDto } from './dto/create-reserva.dto.js';
import {
  AVISO_RETENCAO_VAGA,
  RESERVA_EXPIRACAO_MINUTOS,
  RESERVA_EXPIRACAO_MS,
} from './reservas.constants.js';

const MAX_TOTAL_AMOUNT = '99999999.99';

const summaryInclude = {
  experience: {
    select: {
      id: true,
      title: true,
      startsAt: true,
      endsAt: true,
      isAvailable: true,
      capacity: true,
      availableSeats: true,
    },
  },
  payments: { orderBy: [{ createdAt: 'desc' as const }, { id: 'desc' as const }], take: 1 },
} satisfies Prisma.BookingInclude;

type BookingSummary = Prisma.BookingGetPayload<{ include: typeof summaryInclude }>;

interface LockedExperienciaRow {
  id: string;
  slug: string;
  title: string;
  price: string | number | { toString(): string };
  startsAt: Date | string;
  endsAt: Date | string;
  capacity: number | bigint;
  availableSeats: number | bigint;
  isAvailable: boolean | number | bigint;
}

type ReservaTxClient = Pick<Prisma.TransactionClient, 'booking' | '$executeRaw'>;

const TRANSACTION_OPTIONS = {
  maxWait: 10_000,
  timeout: 15_000,
} as const;

export function bookingDeadline(booking: { expiresAt: Date }): Date {
  return booking.expiresAt;
}

export function assertBookingPending(booking: BookingSummary, now: Date) {
  if (booking.status === 'CONFIRMED') {
    throw new ConflictException({ code: 'BOOKING_NOT_PENDING', message: 'A reserva já foi paga.' });
  }
  if (bookingDeadline(booking) <= now) {
    throw new ConflictException({ code: 'BOOKING_EXPIRED', message: 'O prazo da reserva terminou.' });
  }
  if (booking.status !== 'PENDING') {
    throw new ConflictException({ code: 'BOOKING_NOT_PENDING', message: 'A reserva foi cancelada.' });
  }
}

function assertRevision(booking: BookingSummary, revision: number) {
  if (booking.revision !== revision) {
    throw new ConflictException({
      code: 'STALE_BOOKING_SUMMARY',
      message: 'A reserva foi atualizada. Revise os dados novamente.',
    });
  }
}

export async function lockExperience(tx: Prisma.TransactionClient, experienceId: string) {
  await tx.$queryRaw`SELECT id FROM Experiencia WHERE id = ${experienceId} FOR UPDATE`;
}

export async function findOwnedBooking(tx: Prisma.TransactionClient, id: string, userId: string) {
  const booking = await tx.booking.findFirst({ where: { id, userId }, include: summaryInclude });
  if (!booking) throw new NotFoundException('Reserva não encontrada.');
  return booking;
}

export async function lockOwnedBooking(tx: Prisma.TransactionClient, id: string, userId: string) {
  const booking = await tx.booking.findFirst({ where: { id, userId }, select: { experienceId: true } });
  if (!booking) throw new NotFoundException('Reserva não encontrada.');
  await lockExperience(tx, booking.experienceId);
  return findOwnedBooking(tx, id, userId);
}

function paymentDetails(payment: BookingSummary['payments'][number]) {
  return {
    id: payment.id,
    status: payment.status,
    method: payment.method,
    externalId: payment.externalId,
    paidAt: payment.paidAt,
  };
}

function bookingDetails(booking: BookingSummary) {
  const { id, title, startsAt, endsAt } = booking.experience;
  return {
    experience: { id, title, startsAt, endsAt },
    seats: booking.seats,
    unitAmount: booking.totalAmount.div(booking.seats).toFixed(2),
    totalAmount: booking.totalAmount.toFixed(2),
    currency: 'BRL',
  };
}

function summary(booking: BookingSummary) {
  const now = new Date();
  const active = booking.status === 'PENDING' && bookingDeadline(booking) > now;
  return {
    id: booking.id,
    ...bookingDetails(booking),
    conditions: ['Conclua o pagamento até o fim do prazo para garantir as vagas.'],
    status: booking.status,
    expiresAt: bookingDeadline(booking),
    isExpired: booking.status !== 'CONFIRMED' && bookingDeadline(booking) <= now,
    canEdit: active && booking.checkoutConfirmedAt === null,
    revision: booking.revision,
    checkoutConfirmedAt: booking.checkoutConfirmedAt,
    payment: booking.payments[0] ? paymentDetails(booking.payments[0]) : null,
  };
}

@Injectable()
export class ReservasService {
  private readonly logger = new Logger(ReservasService.name);

  constructor(private readonly prisma: PrismaService) {}

  async resumo(id: string, userId: string, isGestor = false) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        experience: {
          select: {
            id: true,
            slug: true,
            title: true,
            location: true,
            biome: true,
            startsAt: true,
            endsAt: true,
            meetingPoint: true,
            meetingTime: true,
            isAvailable: true,
            capacity: true,
            availableSeats: true,
          },
        },
        payments: {
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        },
      },
    });

    if (!booking) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (!isGestor && booking.userId !== userId) {
      this.logger.warn(
        `[RNF04] Tentativa de acesso a reserva de terceiros | dataHora=${new Date().toISOString()} | bookingId=${id} | userId=${userId}`,
      );
      throw new NotFoundException('Reserva não encontrada.');
    }

    const now = new Date();
    const active = booking.status === 'PENDING' && bookingDeadline(booking) > now;

    return {
      ...booking,
      totalAmount: Number(booking.totalAmount),
      totalAmountFormatted: centsToFormattedBrl(decimalStringToCents(String(booking.totalAmount))),
      unitAmount: booking.totalAmount.div(booking.seats).toFixed(2),
      currency: 'BRL',
      conditions: ['Conclua o pagamento até o fim do prazo para garantir as vagas.'],
      isExpired: booking.status !== 'CONFIRMED' && bookingDeadline(booking) <= now,
      canEdit: active && booking.checkoutConfirmedAt === null,
      payment: booking.payments[0] ? paymentDetails(booking.payments[0]) : null,
      payments: booking.payments.map((p) => ({
        ...p,
        amount: Number(p.amount),
        amountFormatted: centsToFormattedBrl(decimalStringToCents(String(p.amount))),
        refundedAmount: p.refundedAmount ? Number(p.refundedAmount) : null,
        retainedAmount: p.retainedAmount ? Number(p.retainedAmount) : null,
      })),
    };
  }

  async alterarQuantidade(id: string, userId: string, seats: number, revision: number) {
    return this.prisma.$transaction(async (tx) => {
      const initialBooking = await lockOwnedBooking(tx, id, userId);
      const now = new Date();
      assertBookingPending(initialBooking, now);
      await this.liberarReservasExpiradasDaExperiencia(tx, initialBooking.experienceId, now);
      const booking = await findOwnedBooking(tx, id, userId);
      assertBookingPending(booking, now);
      assertRevision(booking, revision);
      if (booking.checkoutConfirmedAt) {
        throw new ConflictException({
          code: 'BOOKING_NOT_EDITABLE',
          message: 'A reserva já foi confirmada para pagamento.',
        });
      }

      const extra = seats - booking.seats;
      if (extra === 0) return summary(booking);
      if (extra > 0) {
        this.validateAdditionalSeats(booking, extra, now);
        const debited = await tx.$executeRaw`
          UPDATE Experiencia
          SET availableSeats = availableSeats - ${extra}
          WHERE id = ${booking.experienceId}
            AND availableSeats >= ${extra}
        `;
        if (Number(debited) !== 1) {
          throw new ConflictException({
            code: 'INSUFFICIENT_SEATS',
            message: 'Não há vagas suficientes para aumentar a reserva.',
          });
        }
      } else {
        await tx.$executeRaw`
          UPDATE Experiencia
          SET availableSeats = LEAST(capacity, availableSeats + ${-extra})
          WHERE id = ${booking.experienceId}
        `;
      }

      const unitAmount = booking.totalAmount.div(booking.seats).toDecimalPlaces(2);
      const totalAmount = unitAmount.mul(seats);
      if (totalAmount.gt(MAX_TOTAL_AMOUNT)) {
        throw new ConflictException({
          code: 'BOOKING_TOTAL_EXCEEDS_LIMIT',
          message: 'O total da reserva excede o limite permitido.',
        });
      }

      const updated = await tx.booking.update({
        where: { id },
        data: { seats, totalAmount, revision: { increment: 1 } },
        include: summaryInclude,
      });
      return summary(updated);
    }, { isolationLevel: 'ReadCommitted' });
  }

  async confirmar(id: string, userId: string, revision: number) {
    return this.prisma.$transaction(async (tx) => {
      const booking = await lockOwnedBooking(tx, id, userId);
      const now = new Date();
      assertBookingPending(booking, now);
      assertRevision(booking, revision);
      if (booking.checkoutConfirmedAt) return summary(booking);
      if (booking.experience.startsAt <= now) {
        throw new ConflictException({
          code: 'EXPERIENCE_ALREADY_STARTED',
          message: 'A experiência já começou.',
        });
      }

      const updated = await tx.booking.update({
        where: { id },
        data: { checkoutConfirmedAt: now },
        include: summaryInclude,
      });
      return summary(updated);
    }, { isolationLevel: 'ReadCommitted' });
  }

  async comprovante(id: string, userId: string) {
    const booking = await findOwnedBooking(this.prisma, id, userId);
    const payment = booking.status === 'CONFIRMED' && await this.prisma.payment.findFirst({
      where: { bookingId: id, status: 'PAID' },
      orderBy: [{ paidAt: 'asc' }, { id: 'asc' }],
    });
    if (!payment) {
      throw new ConflictException({
        code: 'RECEIPT_UNAVAILABLE',
        message: 'O comprovante fica disponível após a aprovação do pagamento.',
      });
    }
    return {
      bookingId: booking.id,
      bookingStatus: booking.status,
      ...bookingDetails(booking),
      payment: paymentDetails(payment),
    };
  }

  private validateAdditionalSeats(
    booking: BookingSummary,
    extra: number,
    now: Date,
  ) {
    if (!booking.experience.isAvailable || booking.experience.startsAt <= now) {
      throw new ConflictException({
        code: 'EXPERIENCE_UNAVAILABLE',
        message: 'A experiência não está disponível para acrescentar vagas.',
      });
    }

    if (booking.experience.availableSeats < extra) {
      throw new ConflictException({
        code: 'INSUFFICIENT_SEATS',
        message: 'Não há vagas suficientes para aumentar a reserva.',
      });
    }
  }

  /**
   * US08: Cria uma reserva em estado PENDING com retenção de 30 minutos (RF12 / RNF02).
   * Usa transação ACID com lock pessimista (SELECT ... FOR UPDATE) e débito condicional
   * para impedir overbooking sob alta concorrência.
   */
  async create(userId: string, dto: CreateReservaDto) {
    // Valida o usuário fora da transação para que o lock de linha na Experiência
    // seja a primeira operação do bloco ACID (evita snapshot antigo em REPEATABLE READ).
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário autenticado não encontrado.');
    }

    const result = await this.prisma.$transaction(async (tx) => {
      const now = new Date();

      const rows = await tx.$queryRaw<LockedExperienciaRow[]>`
        SELECT id, slug, title, price, startsAt, endsAt, capacity, availableSeats, isAvailable
        FROM Experiencia
        WHERE id = ${dto.experienceId}
        FOR UPDATE
      `;
      const experiencia = rows[0];

      if (!experiencia) {
        throw new NotFoundException(`Experiência com ID '${dto.experienceId}' não encontrada.`);
      }

      const capacity = Number(experiencia.capacity);
      const { restoredSeats } = await this.liberarReservasExpiradasDaExperiencia(
        tx,
        experiencia.id,
        now,
      );
      const availableSeats = Math.min(
        capacity,
        Number(experiencia.availableSeats) + restoredSeats,
      );

      const isAvailable = Boolean(experiencia.isAvailable);
      if (!isAvailable) {
        throw new BadRequestException(
          'Esta experiência não está disponível para reservas no momento.',
        );
      }

      const startsAt =
        experiencia.startsAt instanceof Date
          ? experiencia.startsAt
          : new Date(experiencia.startsAt);
      const endsAt =
        experiencia.endsAt instanceof Date
          ? experiencia.endsAt
          : new Date(experiencia.endsAt);

      if (
        Number.isNaN(startsAt.getTime()) ||
        Number.isNaN(endsAt.getTime()) ||
        endsAt <= startsAt
      ) {
        throw new BadRequestException('A experiência possui um período de datas inválido.');
      }

      if (startsAt <= now) {
        throw new BadRequestException(
          'Não é possível reservar uma experiência com data passada ou já iniciada.',
        );
      }

      if (availableSeats <= 0) {
        throw new ConflictException('Não há vagas disponíveis para esta experiência.');
      }

      if (availableSeats < dto.seats) {
        throw new ConflictException(
          `Vagas insuficientes para esta experiência. Solicitado: ${dto.seats}, disponível: ${availableSeats}.`,
        );
      }

      const updatedRows = await tx.$executeRaw`
        UPDATE Experiencia
        SET availableSeats = availableSeats - ${dto.seats}
        WHERE id = ${experiencia.id}
          AND isAvailable = true
          AND availableSeats >= ${dto.seats}
      `;

      if (Number(updatedRows) !== 1) {
        throw new ConflictException(
          'Não foi possível reservar as vagas solicitadas. Verifique a disponibilidade atualizada.',
        );
      }

      const unitPriceCents = decimalStringToCents(String(experiencia.price));
      const totalAmountCents = unitPriceCents * dto.seats;
      const totalAmountDecimal = centsToDecimalString(totalAmountCents);
      const totalAmountFormatted = centsToFormattedBrl(totalAmountCents);
      const expiresAt = new Date(now.getTime() + RESERVA_EXPIRACAO_MS);

      const booking = await tx.booking.create({
        data: {
          userId,
          experienceId: experiencia.id,
          seats: dto.seats,
          totalAmount: totalAmountDecimal,
          status: BookingStatus.PENDING,
          expiresAt,
        },
      });

      const remainingSeats = availableSeats - dto.seats;

      return {
        message:
          'Reserva criada com sucesso! Conclua o pagamento em até 30 minutos para garantir sua vaga.',
        aviso: AVISO_RETENCAO_VAGA,
        data: {
          id: booking.id,
          userId: booking.userId,
          experienceId: booking.experienceId,
          seats: booking.seats,
          totalAmount: Number(booking.totalAmount),
          totalAmountDecimal,
          totalAmountCents,
          totalAmountFormatted,
          status: booking.status,
          expiresAt: booking.expiresAt,
          createdAt: booking.createdAt,
          retentionMinutes: RESERVA_EXPIRACAO_MINUTOS,
          experience: {
            id: experiencia.id,
            slug: experiencia.slug,
            title: experiencia.title,
            startsAt,
            endsAt,
            price: Number(experiencia.price),
            priceDecimal: centsToDecimalString(unitPriceCents),
            priceCents: unitPriceCents,
            priceFormatted: centsToFormattedBrl(unitPriceCents),
            capacity,
            availableSeats: remainingSeats,
          },
        },
      };
    }, TRANSACTION_OPTIONS);

    this.logger.log(
      `Reserva ${result.data.id} criada como PENDING (${dto.seats} vaga(s)) para experiência ${dto.experienceId}`,
    );

    return result;
  }

  /**
   * Cancela reservas PENDING expiradas e devolve as vagas para cada experiência afetada.
   * Mantém a mesma ordem de lock (Experiencia -> Booking) de `create()` para evitar deadlocks.
   */
  async cancelarReservasExpiradas(
    now = new Date(),
  ): Promise<{ canceledCount: number; restoredSeats: number }> {
    const expiredExperiences = await this.prisma.booking.findMany({
      where: {
        status: BookingStatus.PENDING,
        expiresAt: { lte: now },
      },
      distinct: ['experienceId'],
      select: { experienceId: true },
    });

    if (expiredExperiences.length === 0) {
      return { canceledCount: 0, restoredSeats: 0 };
    }

    let totalCanceled = 0;
    let totalRestoredSeats = 0;

    for (const { experienceId } of expiredExperiences) {
      try {
        const outcome = await this.prisma.$transaction(async (tx) => {
          const locked = await tx.$queryRaw<Array<{ id: string }>>`
            SELECT id
            FROM Experiencia
            WHERE id = ${experienceId}
            FOR UPDATE
          `;

          if (locked.length === 0) {
            return { canceledCount: 0, restoredSeats: 0 };
          }

          return this.liberarReservasExpiradasDaExperiencia(tx, experienceId, now);
        }, TRANSACTION_OPTIONS);

        totalCanceled += outcome.canceledCount;
        totalRestoredSeats += outcome.restoredSeats;
      } catch (error) {
        this.logger.error(
          `Erro ao expirar reservas da experiência ${experienceId}: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }

    if (totalCanceled > 0) {
      this.logger.log(
        `Expiração automática: ${totalCanceled} reserva(s) cancelada(s) e ${totalRestoredSeats} vaga(s) devolvida(s).`,
      );
    }

    return {
      canceledCount: totalCanceled,
      restoredSeats: totalRestoredSeats,
    };
  }

  /**
   * Deve ser chamado exclusivamente dentro de uma transação com lock FOR UPDATE na Experiência.
   */
  private async liberarReservasExpiradasDaExperiencia(
    tx: ReservaTxClient,
    experienceId: string,
    now: Date,
  ): Promise<{ canceledCount: number; restoredSeats: number }> {
    const expiredBookings = await tx.booking.findMany({
      where: {
        experienceId,
        status: BookingStatus.PENDING,
        expiresAt: { lte: now },
      },
      select: {
        id: true,
        seats: true,
      },
    });

    if (expiredBookings.length === 0) {
      return { canceledCount: 0, restoredSeats: 0 };
    }

    const expiredIds = expiredBookings.map((booking) => booking.id);
    const seatsToRestore = expiredBookings.reduce((sum, booking) => sum + booking.seats, 0);

    const updated = await tx.booking.updateMany({
      where: {
        id: { in: expiredIds },
        status: BookingStatus.PENDING,
      },
      data: {
        status: BookingStatus.CANCELED,
      },
    });

    if (updated.count === 0) {
      return { canceledCount: 0, restoredSeats: 0 };
    }

    await tx.$executeRaw`
      UPDATE Experiencia
      SET availableSeats = LEAST(capacity, availableSeats + ${seatsToRestore})
      WHERE id = ${experienceId}
    `;

    return {
      canceledCount: updated.count,
      restoredSeats: seatsToRestore,
    };
  }

  async findByUser(userId: string) {
    const bookings = await this.prisma.booking.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        experience: {
          select: {
            id: true,
            slug: true,
            title: true,
            location: true,
            startsAt: true,
            endsAt: true,
            meetingPoint: true,
            meetingTime: true,
          },
        },
        payments: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    return bookings.map((b) => ({
      ...b,
      totalAmount: Number(b.totalAmount),
      totalAmountFormatted: centsToFormattedBrl(decimalStringToCents(String(b.totalAmount))),
      payments: b.payments.map((p) => ({
        ...p,
        amount: Number(p.amount),
        amountFormatted: centsToFormattedBrl(decimalStringToCents(String(p.amount))),
        refundedAmount: p.refundedAmount ? Number(p.refundedAmount) : null,
        retainedAmount: p.retainedAmount ? Number(p.retainedAmount) : null,
      })),
    }));
  }
}
