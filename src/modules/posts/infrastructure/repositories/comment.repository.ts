import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CommentRepositoryPort } from '@posts/domain/ports/comment.repository.port';
import { Comment } from '@posts/domain/entities/comment.entity';
import { CommentOrmEntity } from '@posts/infrastructure/orm/comment.orm-entity';
import { CommentMapper } from '@posts/infrastructure/orm/comment.mapper';

@Injectable()
export class CommentRepository implements CommentRepositoryPort {
  constructor(
    @InjectRepository(CommentOrmEntity)
    private readonly repo: Repository<CommentOrmEntity>,
  ) {}

  async findById(id: string): Promise<Comment | null> {
    const orm = await this.repo.findOne({ where: { id } });
    return orm ? CommentMapper.toDomain(orm) : null;
  }

  async findByPostId(postId: string): Promise<Comment[]> {
    const orms = await this.repo.find({
      where: { postId },
      order: { createdAt: 'ASC' },
    });
    return orms.map(CommentMapper.toDomain);
  }

  async save(comment: Comment): Promise<void> {
    await this.repo.save(CommentMapper.toOrm(comment));
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
