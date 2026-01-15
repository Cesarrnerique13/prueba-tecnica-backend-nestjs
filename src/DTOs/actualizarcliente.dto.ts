import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsBoolean, IsOptional } from 'class-validator';

export class ActualizarClienteDto {
  @ApiProperty({ example: 'Juan Perez', description: 'Nombre del cliente' })
  @IsString()
  @IsOptional()
  nombre?: string;

  @ApiProperty({
    description: 'Email del cliente',
    example: 'cliente@mail.com',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Estado del cliente' })
  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
