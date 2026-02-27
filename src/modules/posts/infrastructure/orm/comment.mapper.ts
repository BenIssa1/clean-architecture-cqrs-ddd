import { Comment } from '@posts/domain/entities/comment.entity';
import { CommentOrmEntity } from './comment.orm-entity';

export class CommentMapper {
  static toDomain(orm: CommentOrmEntity): Comment {
    return Comment.reconstitute({
      id: orm.id,
      content: orm.content,
      postId: orm.postId,
      authorId: orm.authorId,
      createdAt: orm.createdAt,
    });
  }

  static toOrm(domain: Comment): CommentOrmEntity {
    const orm = new CommentOrmEntity();
    orm.id = domain.id;
    orm.content = domain.content;
    orm.postId = domain.postId;
    orm.authorId = domain.authorId;
    orm.createdAt = domain.createdAt;
    return orm;
  }
}
