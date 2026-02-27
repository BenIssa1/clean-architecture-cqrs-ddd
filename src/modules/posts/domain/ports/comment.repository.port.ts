import { Comment } from '@posts/domain/entities/comment.entity';

export const COMMENT_REPOSITORY_PORT = 'COMMENT_REPOSITORY_PORT';

export interface CommentRepositoryPort {
  findById(id: string): Promise<Comment | null>;
  findByPostId(postId: string): Promise<Comment[]>;
  save(comment: Comment): Promise<void>;
  delete(id: string): Promise<void>;
}
