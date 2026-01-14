import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CrearProductoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  precio: number;
}
