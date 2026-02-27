import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';
import {
  DomainException,
  ResourceNotFoundException,
  ResourceConflictException,
  AccessForbiddenException,
  InvalidCredentialsException,
  InvalidValueException,
} from '@shared/domain/exceptions/domain.exception';

@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DomainExceptionFilter.name);

  catch(exception: DomainException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status = this.mapToHttpStatus(exception);

    if (status >= 500) {
      this.logger.error(exception.message, exception.stack);
    }

    response.status(status).json({
      statusCode: status,
      error: exception.code,
      message: exception.message,
      timestamp: new Date().toISOString(),
    });
  }

  private mapToHttpStatus(exception: DomainException): number {
    if (exception instanceof ResourceNotFoundException) return HttpStatus.NOT_FOUND;
    if (exception instanceof ResourceConflictException) return HttpStatus.CONFLICT;
    if (exception instanceof AccessForbiddenException) return HttpStatus.FORBIDDEN;
    if (exception instanceof InvalidCredentialsException) return HttpStatus.UNAUTHORIZED;
    if (exception instanceof InvalidValueException) return HttpStatus.UNPROCESSABLE_ENTITY;
    return HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
