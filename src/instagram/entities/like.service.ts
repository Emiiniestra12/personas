import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LikeEntity } from './like.entity';
import { PhotoEntity } from './photo.entity';
import { CreateLikeDto } from '../dto/crearlike.dto';

@Injectable()
export class LikeService {
  constructor(
    @InjectRepository(LikeEntity)
    private likeRepo: Repository<LikeEntity>,

    @InjectRepository(PhotoEntity)
    private photoRepo: Repository<PhotoEntity>,
  ) {}

  async createLike(dto: CreateLikeDto) {
    const userId = 1; 

    
    let photo = await this.photoRepo.findOne({ where: { id: dto.photoId } });
    if (!photo) {
      photo = this.photoRepo.create({
        id: dto.photoId,
        smallUrl: dto.smallUrl,
        regularUrl: dto.regularUrl,
      });
      await this.photoRepo.save(photo);
    }

    
    const alreadyLike = await this.likeRepo.findOne({
      where: { user: { id: userId }, photo: { id: dto.photoId } },
    });
    if (alreadyLike) throw new BadRequestException('Ya diste like a esta foto');

    
    const like = this.likeRepo.create({
      user: { id: userId } as any,
      photo: { id: dto.photoId } as any,
    });

    return this.likeRepo.save(like);
  }

  async removeLike(likeId: string) {
  const like = await this.likeRepo.findOne({ where: { id: Number(likeId) } });
  if (!like) throw new BadRequestException('No existe el like');

  await this.likeRepo.remove(like);
  return { message: 'Like eliminado correctamente' };
}

  async getLikesByUser() {
    return this.likeRepo.find({
      where: { user: { id: 1 } },
      relations: ['photo'],
    });
  }
}
