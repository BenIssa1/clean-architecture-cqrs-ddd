import { AggregateRoot } from '@shared/domain/aggregate-root';
import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';
import { TagCreatedEvent } from '@posts/domain/events/tag-created.event';

interface TagProps {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
}

export class Tag extends AggregateRoot {
  private constructor(private readonly props: TagProps) {
    super();
  }

  get id(): string { return this.props.id; }
  get name(): string { return this.props.name; }
  get slug(): string { return this.props.slug; }
  get createdAt(): Date { return this.props.createdAt; }

  static create(props: { id: string; name: string }): Tag {
    const name = props.name?.trim();
    Tag.validateName(name);
    const slug = Tag.toSlug(name);

    const tag = new Tag({ id: props.id, name, slug, createdAt: new Date() });
    tag.addDomainEvent(new TagCreatedEvent(tag.id, tag.name, tag.slug));
    return tag;
  }

  static reconstitute(props: TagProps): Tag {
    return new Tag(props);
  }

  rename(name: string): Tag {
    const trimmed = name?.trim();
    Tag.validateName(trimmed);
    return new Tag({ ...this.props, name: trimmed, slug: Tag.toSlug(trimmed) });
  }

  private static validateName(name: string): void {
    if (!name) throw new InvalidValueException('Tag name cannot be empty');
    if (name.length < 2) throw new InvalidValueException('Tag name must be at least 2 characters');
    if (name.length > 30) throw new InvalidValueException('Tag name must not exceed 30 characters');
  }

  static toSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}
