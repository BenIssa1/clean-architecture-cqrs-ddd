import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { ListTagsQuery } from '@posts/application/queries/list-tags.query';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { Tag } from '@posts/domain/entities/tag.entity';

@QueryHandler(ListTagsQuery)
export class ListTagsHandler implements IQueryHandler<ListTagsQuery, Tag[]> {
  constructor(
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(): Promise<Tag[]> {
    return this.tagRepository.findAll();
  }
}
