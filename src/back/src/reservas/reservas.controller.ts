import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/auth.types.js';
import { UserRole } from '../user/dto/create-user.dto.js';
import { CreateReservaDto } from './dto/create-reserva.dto.js';
import { AlterarReservaDto, ConfirmarReservaDto } from './dto/reservas.dto.js';
import { PagamentosService } from './pagamentos.service.js';
import { ReservasService } from './reservas.service.js';

@Controller('reservas')
export class ReservasController {
  private readonly logger = new Logger(ReservasController.name);

  constructor(
    private readonly reservas: ReservasService,
    private readonly pagamentos: PagamentosService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Req() req: AuthenticatedRequest, @Body() dto: CreateReservaDto) {
    this.logger.log(
      `Usuário ${req.user.email} solicitou reserva de ${dto.seats} vaga(s) na experiência ${dto.experienceId} (US08)`,
    );
    return this.reservas.create(req.user.sub, dto);
  }

  @Get('minhas')
  async findMinhas(@Req() req: AuthenticatedRequest) {
    return this.reservas.findByUser(req.user.sub);
  }

  @Get(':id')
  resumo(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.reservas.resumo(id, request.user.sub, request.user.role === UserRole.GESTOR);
  }

  @Patch(':id')
  alterar(
    @Param('id') id: string,
    @Req() request: AuthenticatedRequest,
    @Body() dto: AlterarReservaDto,
  ) {
    return this.reservas.alterarQuantidade(id, request.user.sub, dto.seats, dto.revision);
  }

  @Post(':id/confirmar')
  @HttpCode(HttpStatus.OK)
  confirmar(
    @Param('id') id: string,
    @Req() request: AuthenticatedRequest,
    @Body() dto: ConfirmarReservaDto,
  ) {
    return this.reservas.confirmar(id, request.user.sub, dto.revision);
  }

  @Post(':id/pagamentos')
  @HttpCode(HttpStatus.OK)
  iniciarPagamento(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.pagamentos.iniciar(id, request.user.sub);
  }

  @Get(':id/comprovante')
  comprovante(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.reservas.comprovante(id, request.user.sub);
  }
}

