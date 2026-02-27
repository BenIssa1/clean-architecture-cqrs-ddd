import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class CommentContent {
  private readonly value: string;

  constructor(content: string) {
    const trimmed = content?.trim();
    if (!trimmed) throw new InvalidValueException('Comment content cannot be empty');
    if (trimmed.length > 2000) throw new InvalidValueException('Comment content must not exceed 2000 characters');
    this.value = trimmed;
  }

  toString(): string {
    return this.value;
  }
}
