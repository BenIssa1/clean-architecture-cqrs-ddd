import { InvalidValueException } from '@shared/domain/exceptions/domain.exception';

export class Password {
  private readonly value: string;

  constructor(password: string) {
    const errors = this.validate(password);
    if (errors.length > 0) {
      throw new InvalidValueException(errors.join('. '));
    }
    this.value = password;
  }

  private validate(password: string): string[] {
    const errors: string[] = [];
    if (!password || password.length < 8) errors.push('Password must be at least 8 characters');
    if (!/[A-Z]/.test(password)) errors.push('Password must contain at least one uppercase letter');
    if (!/[0-9]/.test(password)) errors.push('Password must contain at least one number');
    return errors;
  }

  toString(): string {
    return this.value;
  }
}
