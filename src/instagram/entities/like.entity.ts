import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { UserEntity } from './usuari.entity';
import { PhotoEntity } from './photo.entity';

@Entity('likes')
export class LikeEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.likes, { eager: true })
  user: UserEntity;

  @ManyToOne(() => PhotoEntity, (photo) => photo.likes, { eager: true })
  photo: PhotoEntity;
}
