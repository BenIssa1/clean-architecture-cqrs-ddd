import { Post } from '@posts/domain/entities/post.entity';
import { AccessForbiddenException } from '@shared/domain/exceptions/domain.exception';

export class PostAuthorizationService {
  assertCanModify(post: Post, requesterId: string): void {
    if (post.authorId !== requesterId) {
      throw new AccessForbiddenException('You can only modify your own posts');
    }
  }
}
