import { Tag } from '@posts/domain/entities/tag.entity';

export const TAG_REPOSITORY_PORT = 'TAG_REPOSITORY_PORT';

export interface TagRepositoryPort {
  findById(id: string): Promise<Tag | null>;
  findBySlug(slug: string): Promise<Tag | null>;
  findByIds(ids: string[]): Promise<Tag[]>;
  findAll(): Promise<Tag[]>;
  save(tag: Tag): Promise<void>;
  delete(id: string): Promise<void>;
}
