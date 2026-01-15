import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min } from 'class-validator';

export class PagarCuotaDto {
  @ApiProperty({ example: 15.99, description: 'Monto a pagar de la cuota' })
  @IsNumber()
  @Min(0.1)
  monto: number;
}
