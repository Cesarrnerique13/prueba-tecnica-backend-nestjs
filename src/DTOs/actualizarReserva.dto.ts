import { IsNotEmpty, IsNumber } from 'class-validator';

export class ActualizarTotalReserva {
  @IsNumber()
  @IsNotEmpty()
  total: number;
}
