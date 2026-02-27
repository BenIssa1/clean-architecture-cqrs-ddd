import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { ListPostsQuery } from '@posts/application/queries/list-posts.query';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { PaginatedResult } from '@shared/types/paginated-result';
import { Post } from '@posts/domain/entities/post.entity';

@QueryHandler(ListPostsQuery)
export class ListPostsHandler implements IQueryHandler<ListPostsQuery, PaginatedResult<Post>> {
  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
  ) {}

  async execute(query: ListPostsQuery): Promise<PaginatedResult<Post>> {
    return this.postRepository.findAllPublished({
      page: query.page,
      limit: Math.min(query.limit, 50),
    });
  }
}
