import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsInt, IsNumber, Min } from 'class-validator';

export class CrearReservasDto {
  // eslint-disable-next-line prettier/prettier
  @ApiProperty({ example: 1, description: 'ID del cliente que realiza la reserva' })
  @IsInt()
  @Min(1)
  clienteId: number;

  // eslint-disable-next-line prettier/prettier
  @ApiProperty({ example: [1, 2, 3], description: 'Lista de IDs de productos a reservar' })
  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  productosIds: number[];

  // eslint-disable-next-line prettier/prettier
  @ApiProperty({ example: 3, description: 'Cantidad de cuotas para el pago de la reserva' })
  @IsInt()
  @Min(1)
  cantidadCuotas: number;
}
