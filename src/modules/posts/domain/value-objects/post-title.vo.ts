import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class PostTitle {
  private readonly value: string;

  constructor(title: string) {
    const trimmed = title?.trim();
    if (!trimmed) throw new InvalidValueException('Post title cannot be empty');
    if (trimmed.length < 3) throw new InvalidValueException('Post title must be at least 3 characters');
    if (trimmed.length > 200) throw new InvalidValueException('Post title must not exceed 200 characters');
    this.value = trimmed;
  }

  toSlug(): string {
    return this.value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  toString(): string {
    return this.value;
  }
}
