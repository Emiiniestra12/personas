import { Controller, Post, Delete, Get, Param, Body } from '@nestjs/common';
import { LikeService } from './like.service';
import { CreateLikeDto } from '../dto/crearlike.dto';

@Controller('likes')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  createLike(@Body() dto: CreateLikeDto) {
    return this.likeService.createLike(dto);
  }

  @Delete(':Id')
  deleteLike(@Param('Id') photoId: string) {
    return this.likeService.removeLike(photoId);
  }

  @Get()
  getLikes() {
    return this.likeService.getLikesByUser();
  }
}
