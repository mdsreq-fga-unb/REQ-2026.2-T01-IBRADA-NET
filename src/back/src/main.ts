import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true,
    instrument: ObserveInstrument,
  });

  // Sem este pipe os decorators do class-validator (DTOs) não rodam.
  // whitelist + forbidNonWhitelisted: campo fora do DTO (ex.: role no PATCH) vira 400.
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );

  // O front (outra origem) chama a API com o header Authorization.
  // FRONTEND_URL aceita várias origens separadas por vírgula. Além delas, libera
  // os domínios *.vercel.app (previews da homologação) e localhost fora de produção.
  const allowedOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);
  const isProd = process.env.NODE_ENV === 'production';
  app.enableCors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      if (
        !origin || // chamadas sem Origin (curl, health check, webhooks)
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin) ||
        (!isProd && /^http:\/\/localhost(:\d+)?$/.test(origin))
      ) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  });

  // O Render (e outros PaaS) define PORT; 0.0.0.0 para aceitar conexões externas.
  await app.listen(process.env.PORT ?? 3001, '0.0.0.0');
}
await bootstrap();
