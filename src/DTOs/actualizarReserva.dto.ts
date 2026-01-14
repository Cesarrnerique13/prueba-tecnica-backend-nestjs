import { IsNumber, Min } from 'class-validator';

export class ActualizarTotalReserva {
  @IsNumber()
  @Min(0)
  total: number;
}
