import {
  IsString,
  MaxLength,
  MinLength,
  IsEmail,
  IsOptional,
  IsEnum,
} from "class-validator";
import { status } from "../enum/status.enum";

export class UpdatePersona {

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  nombre: string;

  @IsString()
  @MinLength(1)
  @MaxLength(10)
  telefono: string;

  @IsEmail()
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  correo: string;

  @IsString()
  @MinLength(1)
  @MaxLength(6)
  codigoe: string;

  @IsEnum(status)
  @IsOptional()
  status?: status;
}
