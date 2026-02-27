import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { ListPostsByTagQuery } from '@posts/application/queries/list-posts-by-tag.query';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { Tag } from '@posts/domain/entities/tag.entity';
import { PaginatedResult } from '@shared/types/paginated-result';
import { Post } from '@posts/domain/entities/post.entity';

@QueryHandler(ListPostsByTagQuery)
export class ListPostsByTagHandler implements IQueryHandler<ListPostsByTagQuery, PaginatedResult<Post>> {
  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
  ) {}

  async execute(query: ListPostsByTagQuery): Promise<PaginatedResult<Post>> {
    const slug = Tag.toSlug(query.tag);
    return this.postRepository.findByTag(slug, {
      page: query.page,
      limit: Math.min(query.limit, 50),
    });
  }
}
