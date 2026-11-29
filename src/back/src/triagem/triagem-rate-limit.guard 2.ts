import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import type { Request, Response } from 'express';

const janelaMs = 60_000;
const limitePorIp = 20;
const limiteDeIps = 10_000;

@Injectable()
export class TriagemRateLimitGuard implements CanActivate {
  private readonly contagens = new Map<string, number>();
  private expiraEm = 0;

  canActivate(context: ExecutionContext): boolean {
    const agora = Date.now();
    if (agora >= this.expiraEm) {
      this.contagens.clear();
      this.expiraEm = agora + janelaMs;
    }

    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const ip = request.ip ?? request.socket.remoteAddress ?? 'desconhecido';
    const total = this.contagens.get(ip);
    if ((total ?? 0) >= limitePorIp || (total === undefined && this.contagens.size >= limiteDeIps)) {
      const segundos = Math.ceil((this.expiraEm - agora) / 1000);
      http.getResponse<Response>().setHeader('Retry-After', segundos);
      throw new HttpException('Muitas solicitações. Tente novamente em instantes.', HttpStatus.TOO_MANY_REQUESTS);
    }

    this.contagens.set(ip, (total ?? 0) + 1);
    return true;
  }
}
