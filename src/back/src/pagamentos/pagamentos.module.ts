import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ReservasModule } from '../reservas/reservas.module.js';
import { PagamentosController } from './pagamentos.controller.js';
import { PagamentosService } from './pagamentos.service.js';
import { PagBankService } from './pagbank.service.js';
import { ComprovantePdfService } from './comprovante-pdf.service.js';

@Module({
  imports: [PrismaModule, ReservasModule],
  controllers: [PagamentosController],
  providers: [PagamentosService, PagBankService, ComprovantePdfService],
  exports: [PagamentosService],
})
export class PagamentosModule {}