import { IsNumber, Min } from 'class-validator';

export class PagarCuotaDto {
  @IsNumber()
  monto: number;
}
