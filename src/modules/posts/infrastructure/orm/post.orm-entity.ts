import {
  Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn,
  ManyToMany, JoinTable,
} from 'typeorm';
import { TagOrmEntity } from './tag.orm-entity';

@Entity('posts')
export class PostOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ unique: true, length: 255 })
  slug: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ name: 'author_id', type: 'uuid' })
  authorId: string;

  @ManyToMany(() => TagOrmEntity, (tag) => tag.posts, { eager: false, cascade: false })
  @JoinTable({
    name: 'post_tags',
    joinColumn: { name: 'post_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
  })
  tags: TagOrmEntity[];

  @Column({ default: false })
  published: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
