import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { Tag } from '@posts/domain/entities/tag.entity';
import { TagOrmEntity } from '@posts/infrastructure/orm/tag.orm-entity';
import { TagMapper } from '@posts/infrastructure/orm/tag.mapper';

@Injectable()
export class TagRepository implements TagRepositoryPort {
  constructor(
    @InjectRepository(TagOrmEntity)
    private readonly repo: Repository<TagOrmEntity>,
  ) {}

  async findById(id: string): Promise<Tag | null> {
    const orm = await this.repo.findOne({ where: { id } });
    return orm ? TagMapper.toDomain(orm) : null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const orm = await this.repo.findOne({ where: { slug } });
    return orm ? TagMapper.toDomain(orm) : null;
  }

  async findByIds(ids: string[]): Promise<Tag[]> {
    if (ids.length === 0) return [];
    const orms = await this.repo.find({ where: { id: In(ids) } });
    return orms.map(TagMapper.toDomain);
  }

  async findAll(): Promise<Tag[]> {
    const orms = await this.repo.find({ order: { name: 'ASC' } });
    return orms.map(TagMapper.toDomain);
  }

  async save(tag: Tag): Promise<void> {
    await this.repo.save(TagMapper.toOrm(tag));
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
