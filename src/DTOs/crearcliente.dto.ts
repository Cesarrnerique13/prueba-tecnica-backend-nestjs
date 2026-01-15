import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CrearClienteDto {
  @ApiProperty({ description: 'Nombre del cliente' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    description: 'Email del cliente',
    example: 'cliente@mail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Estado del cliente' })
  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
