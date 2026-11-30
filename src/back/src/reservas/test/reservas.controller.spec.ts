import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReservasController } from '../reservas.controller.js';
import { ReservasService } from '../reservas.service.js';
import { PagamentosService } from '../pagamentos.service.js';
import { CreateReservaDto } from '../dto/create-reserva.dto.js';
import { IS_PUBLIC_KEY } from '../../auth/public.decorator.js';
import type { AuthenticatedRequest } from '../../auth/auth.types.js';

describe('ReservasController (US08/US09/US10)', () => {
  let controller: ReservasController;
  let service: ReservasService;
  let pagamentos: PagamentosService;

  const mockService = {
    create: vi.fn(),
  };

  const mockPagamentos = {
    iniciar: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    service = mockService as unknown as ReservasService;
    pagamentos = mockPagamentos as unknown as PagamentosService;
    controller = new ReservasController(service, pagamentos);
  });

  it('não deve marcar a rota nem o controller como @Public() (exige autenticação)', () => {
    const classIsPublic = Reflect.getMetadata(IS_PUBLIC_KEY, ReservasController);
    expect(classIsPublic).toBeUndefined();

    const handlers = [
      'create',
      'findMinhas',
      'resumo',
      'alterar',
      'confirmar',
      'iniciarPagamento',
      'comprovante',
    ] as const;

    for (const handler of handlers) {
      const descriptor = Object.getOwnPropertyDescriptor(ReservasController.prototype, handler);
      const handlerIsPublic = Reflect.getMetadata(IS_PUBLIC_KEY, descriptor?.value);
      expect(handlerIsPublic).toBeUndefined();
    }
  });

  it('deve delegar criação de reserva para ReservasService com user.sub e dto', async () => {
    const req = {
      user: {
        sub: 'user-123',
        email: 'cliente@exemplo.com',
        role: 'CLIENTE',
      },
    } as AuthenticatedRequest;

    const dto: CreateReservaDto = {
      experienceId: 'exp-1',
      seats: 2,
    };

    const expected = {
      message: 'Reserva criada com sucesso!',
      data: { id: 'booking-1', status: 'PENDING', seats: 2 },
    };
    mockService.create.mockResolvedValue(expected);

    const result = await controller.create(req, dto);

    expect(mockService.create).toHaveBeenCalledWith('user-123', dto);
    expect(result).toEqual(expected);
  });
});
