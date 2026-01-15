import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class ActualizarTotalReserva {
  @ApiProperty({ example: 15.99, description: 'Nuevo total de la reserva' })
  @IsNumber()
  @IsNotEmpty()
  total: number;
}
