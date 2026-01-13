import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LikeEntity } from './like.entity';
import { PhotoEntity } from './photo.entity';
import { UserEntity } from './usuari.entity';
import { LikeService } from './like.service';
import { LikeController } from './like.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      LikeEntity,
      PhotoEntity,
      UserEntity
    ]),
  ],
  controllers: [LikeController],
  providers: [LikeService],
  exports: [LikeService],
})
export class LikeModule {}
