import { IsString, MaxLength, MinLength, IsEmail } from "class-validator";

export class CreatePedido {
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  estado: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  departamento: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  @IsEmail()
  correo: string;

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  prioridad: string;

  @IsString()
  imagen: string;
}