import { IsString, IsEmail, IsBoolean, IsOptional } from 'class-validator';

export class ActualizarClienteDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
