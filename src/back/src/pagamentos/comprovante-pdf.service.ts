import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import {
  centsToFormattedBrl,
  decimalStringToCents,
} from '../experiencias/utils/currency.util.js';

export interface DadosComprovantePdf {
  paymentId: string;
  bookingId: string;
  status: 'PAID' | 'REFUNDED';
  method: string;
  installments: number;
  externalId: string | null;
  chargeId: string | null;
  amount: string;
  refundedAmount: string | null;
  retainedAmount: string | null;
  paidAt: Date;
  refundedAt: Date | null;
  customerName: string;
  customerEmail: string;
  experienceTitle: string;
  experienceLocation: string | null;
  experienceBiome: string | null;
  startsAt: Date;
  endsAt: Date;
  meetingPoint: string | null;
  meetingTime: string | null;
  seats: number;
}

function formatarMetodo(method: string, installments: number): string {
  switch (method.toUpperCase()) {
    case 'CREDIT_CARD':
      return installments > 1
        ? `Cartão de Crédito (${installments}x sem juros)`
        : 'Cartão de Crédito (à vista)';
    case 'DEBIT_CARD':
      return 'Cartão de Débito';
    case 'PIX':
      return 'PIX';
    default:
      return 'PagBank Checkout';
  }
}

function formatarDataHoraBr(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/Sao_Paulo',
  }).format(date);
}

@Injectable()
export class ComprovantePdfService {
  async gerarComprovanteBuffer(dados: DadosComprovantePdf): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 48 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err) => reject(err));

      const totalCents = decimalStringToCents(dados.amount);
      const totalFormatado = centsToFormattedBrl(totalCents);

      // Cabeçalho institucional
      doc
        .rect(48, 44, 499, 64)
        .fill('#2f5d3a');

      doc
        .fillColor('#ffffff')
        .font('Helvetica-Bold')
        .fontSize(18)
        .text('IBRADA — Ecoturismo', 64, 58);

      doc
        .font('Helvetica')
        .fontSize(10)
        .text('Comprovante Oficial de Transação e Reserva', 64, 82);

      // Status da transação
      const isRefunded = dados.status === 'REFUNDED';
      doc
        .fillColor(isRefunded ? '#991b1b' : '#166534')
        .font('Helvetica-Bold')
        .fontSize(12)
        .text(
          isRefunded
            ? 'STATUS: PAGAMENTO ESTORNADO / RESERVA CANCELADA'
            : 'STATUS: PAGAMENTO APROVADO / RESERVA CONFIRMADA',
          48,
          126,
        );

      doc.moveTo(48, 148).lineTo(547, 148).strokeColor('#d6d3d1').stroke();

      // Bloco 1: Dados da Transação
      let y = 162;
      const linha = (rotulo: string, valor: string) => {
        doc.fillColor('#57534e').font('Helvetica-Bold').fontSize(9.5).text(rotulo, 48, y);
        doc.fillColor('#1c1917').font('Helvetica').fontSize(10).text(valor, 210, y, { width: 337 });
        y += 20;
      };

      doc.fillColor('#2f5d3a').font('Helvetica-Bold').fontSize(11).text('Dados da Transação', 48, y);
      y += 20;

      linha('Código do Comprovante:', dados.paymentId);
      linha('Código da Reserva:', dados.bookingId);
      linha('ID Gateway PagBank:', dados.chargeId ?? dados.externalId ?? 'Não informado');
      linha('Forma de Pagamento:', formatarMetodo(dados.method, dados.installments));
      linha('Data da Aprovação:', formatarDataHoraBr(dados.paidAt));
      linha('Valor Total Pago:', totalFormatado);

      if (isRefunded && dados.refundedAmount && dados.retainedAmount) {
        const refundedFmt = centsToFormattedBrl(decimalStringToCents(dados.refundedAmount));
        const retainedFmt = centsToFormattedBrl(decimalStringToCents(dados.retainedAmount));
        linha('Valor Estornado:', refundedFmt);
        linha('Valor Retido (Taxa):', retainedFmt);
        if (dados.refundedAt) {
          linha('Data do Estorno:', formatarDataHoraBr(dados.refundedAt));
        }
      }

      y += 8;
      doc.moveTo(48, y).lineTo(547, y).strokeColor('#d6d3d1').stroke();
      y += 14;

      // Bloco 2: Participante
      doc.fillColor('#2f5d3a').font('Helvetica-Bold').fontSize(11).text('Dados do Cliente', 48, y);
      y += 20;

      linha('Nome:', dados.customerName);
      linha('E-mail:', dados.customerEmail);

      y += 8;
      doc.moveTo(48, y).lineTo(547, y).strokeColor('#d6d3d1').stroke();
      y += 14;

      // Bloco 3: Pacote de Ecoturismo
      doc.fillColor('#2f5d3a').font('Helvetica-Bold').fontSize(11).text('Detalhes do Pacote Reservado', 48, y);
      y += 20;

      linha('Pacote:', dados.experienceTitle);
      if (dados.experienceLocation) {
        linha('Local:', `${dados.experienceLocation}${dados.experienceBiome ? ` (${dados.experienceBiome})` : ''}`);
      }
      linha('Início:', formatarDataHoraBr(dados.startsAt));
      linha('Término:', formatarDataHoraBr(dados.endsAt));
      if (dados.meetingPoint) {
        linha('Ponto de Encontro:', `${dados.meetingPoint}${dados.meetingTime ? ` às ${dados.meetingTime}` : ''}`);
      }
      linha('Vagas Reservadas:', `${dados.seats} ${dados.seats === 1 ? 'vaga' : 'vagas'}`);

      // Rodapé
      doc.moveTo(48, 720).lineTo(547, 720).strokeColor('#d6d3d1').stroke();
      doc
        .fillColor('#78716c')
        .font('Helvetica')
        .fontSize(8.5)
        .text(
          `Documento emitido eletronicamente pelo sistema IBRADA em ${formatarDataHoraBr(new Date())}. Gateway de pagamento: PagBank (PagSeguro).`,
          48,
          732,
          { width: 499, align: 'center' },
        );

      doc.end();
    });
  }
}