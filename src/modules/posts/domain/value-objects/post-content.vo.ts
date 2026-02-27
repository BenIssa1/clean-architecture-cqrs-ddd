import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class PostContent {
  private readonly value: string;

  constructor(content: string) {
    const trimmed = content?.trim();
    if (!trimmed) throw new InvalidValueException('Post content cannot be empty');
    if (trimmed.length < 10) throw new InvalidValueException('Post content must be at least 10 characters');
    if (trimmed.length > 50_000) throw new InvalidValueException('Post content must not exceed 50 000 characters');
    this.value = trimmed;
  }

  toString(): string {
    return this.value;
  }
}
