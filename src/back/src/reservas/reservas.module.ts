import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { PagamentosService } from './pagamentos.service.js';
import { FakePaymentGateway, PAYMENT_GATEWAY } from './payment-gateway.js';
import { ReservasController } from './reservas.controller.js';
import { ReservasService } from './reservas.service.js';
import { ReservasScheduler } from './reservas.scheduler.js';

@Module({
  imports: [PrismaModule],
  controllers: [ReservasController],
  providers: [
    ReservasService,
    ReservasScheduler,
    PagamentosService,
    { provide: PAYMENT_GATEWAY, useClass: FakePaymentGateway },
  ],
  exports: [ReservasService, PagamentosService],
})
export class ReservasModule {}
