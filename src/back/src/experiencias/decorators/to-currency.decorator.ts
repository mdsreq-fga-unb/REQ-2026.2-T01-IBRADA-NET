import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsNotEmpty, Matches, type ValidationOptions } from 'class-validator';
import { parseCurrency } from '../utils/currency.util.js';


export function ToCurrency(validationOptions?: ValidationOptions) {
  return applyDecorators(
    Transform(({ value }) => {
      if (value === null || value === undefined || value === '') {
        return value;
      }
      try {
        const parsed = parseCurrency(value);
        return parsed.decimalString;
      } catch {
        return 'INVALID_CURRENCY';
      }
    }),
    IsNotEmpty({
      message: 'O preço do pacote é obrigatório.',
      ...validationOptions,
    }),
    Matches(/^\d+\.\d{2}$/, {
      message:
        'O preço deve ser um valor monetário positivo válido com até 2 casas decimais (ex: 150.50 ou "150,50").',
      ...validationOptions,
    }),
  );
}
