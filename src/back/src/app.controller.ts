import { Controller, Get } from '@nestjs/common';
import { Public } from './auth/public.decorator.js';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Health check leve (sem banco): usado pelo Render e por cron externo para manter o serviço acordado.
  @Public()
  @Get('health')
  health() {
    return { status: 'ok' };
  }
}
