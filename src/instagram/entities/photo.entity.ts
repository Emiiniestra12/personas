import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { LikeEntity } from './like.entity';

@Entity('photos')
export class PhotoEntity {
  @PrimaryColumn()
  id: string; 

  @Column()
  smallUrl: string;

  @Column()
  regularUrl: string;

  @OneToMany(() => LikeEntity, like => like.photo)
  likes: LikeEntity[];
}
