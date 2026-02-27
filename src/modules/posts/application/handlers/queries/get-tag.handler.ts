import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { GetTagQuery } from '@posts/application/queries/get-tag.query';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { Tag } from '@posts/domain/entities/tag.entity';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@QueryHandler(GetTagQuery)
export class GetTagHandler implements IQueryHandler<GetTagQuery, Tag> {
  constructor(
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(query: GetTagQuery): Promise<Tag> {
    const tag = await this.tagRepository.findById(query.tagId);
    if (!tag) throw new ResourceNotFoundException('Tag not found');
    return tag;
  }
}
