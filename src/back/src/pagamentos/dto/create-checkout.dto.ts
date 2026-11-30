import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCheckoutDto {
  @IsString({ message: 'O ID da reserva deve ser um texto válido.' })
  @IsNotEmpty({ message: 'O ID da reserva é obrigatório.' })
  bookingId: string;
}