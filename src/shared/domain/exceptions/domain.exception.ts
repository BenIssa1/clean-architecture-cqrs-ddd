export abstract class DomainException extends Error {
  constructor(
    message: string,
    public readonly code: string,
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class ResourceNotFoundException extends DomainException {
  constructor(message = 'Resource not found') {
    super(message, 'NOT_FOUND');
  }
}

export class ResourceConflictException extends DomainException {
  constructor(message = 'Resource already exists') {
    super(message, 'CONFLICT');
  }
}

export class AccessForbiddenException extends DomainException {
  constructor(message = 'Access forbidden') {
    super(message, 'FORBIDDEN');
  }
}

export class InvalidCredentialsException extends DomainException {
  constructor(message = 'Invalid credentials') {
    super(message, 'UNAUTHORIZED');
  }
}

export class InvalidValueException extends DomainException {
  constructor(message: string) {
    super(message, 'INVALID_VALUE');
  }
}
