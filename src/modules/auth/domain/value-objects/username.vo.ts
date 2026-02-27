import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class Username {
  private readonly value: string;

  constructor(username: string) {
    const trimmed = username?.trim();
    if (!trimmed) throw new InvalidValueException('Username cannot be empty');
    if (trimmed.length < 3) throw new InvalidValueException('Username must be at least 3 characters');
    if (trimmed.length > 30) throw new InvalidValueException('Username must not exceed 30 characters');
    if (!/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
      throw new InvalidValueException(
        'Username can only contain letters, numbers, underscores and hyphens',
      );
    }
    this.value = trimmed;
  }

  equals(other: Username): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
