import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { Public } from '../auth/public.decorator.js';
import { CriarTriagemDto } from './dto/criar-triagem.dto.js';
import { TriagemRateLimitGuard } from './triagem-rate-limit.guard.js';
import { TriagemService } from './triagem.service.js';

@Controller('triagem')
@UseGuards(TriagemRateLimitGuard)
export class TriagemController {
  constructor(private readonly triagem: TriagemService) {}

  @Public()
  @Post('encaminhamento')
  @HttpCode(200)
  encaminhamento(@Body() dto: CriarTriagemDto) {
    return this.triagem.encaminhamento(dto);
  }

  @Public()
  @Post()
  criar(@Body() dto: CriarTriagemDto) {
    return this.triagem.criar(dto);
  }
}
