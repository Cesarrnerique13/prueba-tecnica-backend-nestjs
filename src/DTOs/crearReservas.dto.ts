import { ArrayNotEmpty, IsArray, IsInt, IsNumber, Min } from 'class-validator';

export class CrearReservasDto {
  @IsNumber()
  clienteId: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsArray({ each: true })
  productosIds: number[];

  @IsInt()
  @Min(1)
  cantidadCoutas: number;
}
