import { Comment } from '@posts/domain/entities/comment.entity';
import { Post } from '@posts/domain/entities/post.entity';
import { AccessForbiddenException } from '@shared/domain/exceptions/domain.exception';

export class CommentAuthorizationService {
  assertCanDelete(comment: Comment, post: Post, requesterId: string): void {
    const isAuthor = comment.authorId === requesterId;
    const isPostOwner = post.authorId === requesterId;
    if (!isAuthor && !isPostOwner) {
      throw new AccessForbiddenException(
        'You can only delete your own comments or comments on your posts',
      );
    }
  }
}
