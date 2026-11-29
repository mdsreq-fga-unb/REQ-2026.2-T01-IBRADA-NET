import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { PagamentosController } from './pagamentos.controller.js';
import { PagamentosService } from './pagamentos.service.js';
import { FakePaymentGateway, PAYMENT_GATEWAY } from './payment-gateway.js';
import { ReservasController } from './reservas.controller.js';
import { ReservasService } from './reservas.service.js';
import { ReservasScheduler } from './reservas.scheduler.js';

@Module({
  imports: [PrismaModule],
  controllers: [ReservasController, PagamentosController],
  providers: [
    ReservasService,
    ReservasScheduler,
    PagamentosService,
    { provide: PAYMENT_GATEWAY, useClass: FakePaymentGateway },
  ],
  exports: [ReservasService],
})
export class ReservasModule {}
