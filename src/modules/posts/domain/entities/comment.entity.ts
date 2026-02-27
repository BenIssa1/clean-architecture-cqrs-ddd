import { AggregateRoot } from '@shared/domain/aggregate-root';
import { CommentCreatedEvent } from '@posts/domain/events/comment-created.event';
import { CommentContent } from '@posts/domain/value-objects/comment-content.vo';

interface CommentProps {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  createdAt: Date;
}

export class Comment extends AggregateRoot {
  private constructor(private readonly props: CommentProps) {
    super();
  }

  get id(): string { return this.props.id; }
  get content(): string { return this.props.content; }
  get postId(): string { return this.props.postId; }
  get authorId(): string { return this.props.authorId; }
  get createdAt(): Date { return this.props.createdAt; }

  static create(props: { id: string; content: string; postId: string; authorId: string }): Comment {
    const content = new CommentContent(props.content).toString();

    const comment = new Comment({ ...props, content, createdAt: new Date() });
    comment.addDomainEvent(new CommentCreatedEvent(comment.id, comment.postId, comment.authorId));
    return comment;
  }

  static reconstitute(props: CommentProps): Comment {
    return new Comment(props);
  }
}
