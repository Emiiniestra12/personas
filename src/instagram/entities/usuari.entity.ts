import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { LikeEntity } from './like.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @OneToMany(() => LikeEntity, like => like.user)
  likes: LikeEntity[];
}
