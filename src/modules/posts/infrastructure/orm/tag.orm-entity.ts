import { Entity, Column, PrimaryColumn, CreateDateColumn, ManyToMany } from 'typeorm';
import { PostOrmEntity } from './post.orm-entity';

@Entity('tags')
export class TagOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ length: 30 })
  name: string;

  @Column({ unique: true, length: 50 })
  slug: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToMany(() => PostOrmEntity, (post) => post.tags)
  posts: PostOrmEntity[];
}
