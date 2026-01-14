import { ArrayNotEmpty, IsArray, IsInt, IsNumber, Min } from 'class-validator';

export class CrearReservasDto {
  @IsNumber()
  clienteId: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  productosIds: number[];

  @IsInt()
  @Min(1)
  cantidadCuotas: number;
}
