import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { PostRepositoryPort, ListPostsFilter } from '@posts/domain/ports/post.repository.port';
import { Post } from '@posts/domain/entities/post.entity';
import { PostOrmEntity } from '@posts/infrastructure/orm/post.orm-entity';
import { TagOrmEntity } from '@posts/infrastructure/orm/tag.orm-entity';
import { PostMapper } from '@posts/infrastructure/orm/post.mapper';
import { PaginatedResult } from '@shared/types/paginated-result';

const RELATIONS = { tags: true };

@Injectable()
export class PostRepository implements PostRepositoryPort {
  constructor(
    @InjectRepository(PostOrmEntity)
    private readonly repo: Repository<PostOrmEntity>,
    @InjectRepository(TagOrmEntity)
    private readonly tagRepo: Repository<TagOrmEntity>,
  ) {}

  async findById(id: string): Promise<Post | null> {
    const orm = await this.repo.findOne({ where: { id }, relations: RELATIONS });
    return orm ? PostMapper.toDomain(orm) : null;
  }

  async findBySlug(slug: string): Promise<Post | null> {
    const orm = await this.repo.findOne({ where: { slug }, relations: RELATIONS });
    return orm ? PostMapper.toDomain(orm) : null;
  }

  async findAllPublished(filter: ListPostsFilter): Promise<PaginatedResult<Post>> {
    const { page, limit } = filter;
    const [orms, total] = await this.repo.findAndCount({
      where: { published: true },
      relations: RELATIONS,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items: orms.map(PostMapper.toDomain), total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findByTag(tag: string, filter: ListPostsFilter): Promise<PaginatedResult<Post>> {
    const { page, limit } = filter;
    const [orms, total] = await this.repo
      .createQueryBuilder('post')
      .innerJoin('post.tags', 'tag', 'tag.slug = :slug', { slug: tag })
      .leftJoinAndSelect('post.tags', 'allTags')
      .where('post.published = true')
      .orderBy('post.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items: orms.map(PostMapper.toDomain), total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async save(post: Post): Promise<void> {
    const tagOrms = post.tagIds.length > 0
      ? await this.tagRepo.find({ where: { id: In(post.tagIds) } })
      : [];

    const orm = PostMapper.toOrm(post);
    orm.tags = tagOrms;
    await this.repo.save(orm);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
