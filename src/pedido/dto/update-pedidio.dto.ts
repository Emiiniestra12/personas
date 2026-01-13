import { IsString, IsEmail, MaxLength, MinLength, IsOptional } from 'class-validator';

export class UpdatePedido {
  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  estado: string;

  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  departamento: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  correo: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  prioridad: string;

  @IsOptional()
  @IsString()
  imagen: string;
}
