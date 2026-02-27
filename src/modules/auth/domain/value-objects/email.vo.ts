import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class Email {
  private readonly value: string;

  constructor(email: string) {
    const normalized = email?.toLowerCase().trim();
    if (!this.isValid(normalized)) {
      throw new InvalidValueException(`Invalid email address: "${email}"`);
    }
    this.value = normalized;
  }

  private isValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  toString(): string {
    return this.value;
  }
}
