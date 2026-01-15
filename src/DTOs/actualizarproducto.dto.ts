import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber, IsString } from 'class-validator';

export class ActualizarProductoDto {
  @ApiProperty({ example: 'Nuevo Nombre', description: 'Nombre del producto' })
  @IsString()
  @IsOptional()
  nombre?: string;

  @ApiProperty({ example: 99.99, description: 'Precio del producto' })
  @IsNumber()
  @IsOptional()
  precio?: number;
}
