import { IsString } from 'class-validator';

export class CreateLikeDto {
  @IsString()
  photoId: string;

  @IsString()
  smallUrl: string;

  @IsString()
  regularUrl: string;
}
