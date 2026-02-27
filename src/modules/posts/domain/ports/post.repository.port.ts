import { Post } from '@posts/domain/entities/post.entity';
import { PaginatedResult } from '@shared/types/paginated-result';

export const POST_REPOSITORY_PORT = 'POST_REPOSITORY_PORT';

export interface ListPostsFilter {
  page: number;
  limit: number;
}

export interface PostRepositoryPort {
  findById(id: string): Promise<Post | null>;
  findBySlug(slug: string): Promise<Post | null>;
  findAllPublished(filter: ListPostsFilter): Promise<PaginatedResult<Post>>;
  save(post: Post): Promise<void>;
  delete(id: string): Promise<void>;
}
