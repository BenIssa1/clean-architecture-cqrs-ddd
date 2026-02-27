import { AggregateRoot } from '@shared/domain/aggregate-root';
import { PostTitle } from '@posts/domain/value-objects/post-title.vo';
import { PostContent } from '@posts/domain/value-objects/post-content.vo';
import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';
import { PostCreatedEvent } from '@posts/domain/events/post-created.event';
import { PostPublishedEvent } from '@posts/domain/events/post-published.event';

const MAX_TAGS = 10;

interface PostProps {
  id: string;
  title: string;
  slug: string;
  content: string;
  tagIds: string[];
  authorId: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Post extends AggregateRoot {
  private constructor(private readonly props: PostProps) {
    super();
  }

  get id(): string { return this.props.id; }
  get title(): string { return this.props.title; }
  get slug(): string { return this.props.slug; }
  get content(): string { return this.props.content; }
  get tagIds(): string[] { return [...this.props.tagIds]; }
  get authorId(): string { return this.props.authorId; }
  get published(): boolean { return this.props.published; }
  get createdAt(): Date { return this.props.createdAt; }
  get updatedAt(): Date { return this.props.updatedAt; }

  static create(props: {
    id: string;
    title: string;
    slug: string;
    content: string;
    tagIds?: string[];
    authorId: string;
  }): Post {
    const title = new PostTitle(props.title).toString();
    const content = new PostContent(props.content).toString();
    const tagIds = Post.deduplicateTagIds(props.tagIds ?? []);
    const now = new Date();

    const post = new Post({ ...props, title, content, tagIds, published: false, createdAt: now, updatedAt: now });
    post.addDomainEvent(new PostCreatedEvent(post.id, post.title, post.slug, post.authorId));
    return post;
  }

  static reconstitute(props: PostProps): Post {
    return new Post(props);
  }

  update(props: { title: string; content: string; slug: string; tagIds?: string[] }): Post {
    const title = new PostTitle(props.title).toString();
    const content = new PostContent(props.content).toString();
    const tagIds = Post.deduplicateTagIds(props.tagIds ?? this.props.tagIds);
    return new Post({ ...this.props, title, content, slug: props.slug, tagIds, updatedAt: new Date() });
  }

  updateTagIds(tagIds: string[]): Post {
    const deduped = Post.deduplicateTagIds(tagIds);
    return new Post({ ...this.props, tagIds: deduped, updatedAt: new Date() });
  }

  publish(): Post {
    const post = new Post({ ...this.props, published: true, updatedAt: new Date() });
    post.addDomainEvent(new PostPublishedEvent(post.id, post.authorId));
    return post;
  }

  unpublish(): Post {
    return new Post({ ...this.props, published: false, updatedAt: new Date() });
  }

  private static deduplicateTagIds(ids: string[]): string[] {
    const unique = [...new Set(ids)];
    if (unique.length > MAX_TAGS) {
      throw new InvalidValueException(`A post cannot have more than ${MAX_TAGS} tags`);
    }
    return unique;
  }
}
