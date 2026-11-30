import { Module } from '@nestjs/common';
import { TriagemController } from './triagem.controller.js';
import { TriagemRateLimitGuard } from './triagem-rate-limit.guard.js';
import { TriagemService } from './triagem.service.js';

@Module({
  controllers: [TriagemController],
  providers: [TriagemService, TriagemRateLimitGuard],
})
export class TriagemModule {}
