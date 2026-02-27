import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { LoginCommand } from '@auth/application/commands/login.command';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@auth/domain/ports/user.repository.port';
import { TOKEN_SERVICE_PORT, TokenServicePort } from '@auth/domain/ports/token.service.port';
import { PASSWORD_HASHER_PORT, PasswordHasherPort } from '@auth/domain/ports/password-hasher.port';
import { InvalidCredentialsException } from '@shared/domain/exceptions/domain.exception';  
import { AuthResponse } from '@auth/application/responses/auth.response';

@CommandHandler(LoginCommand)
export class LoginHandler implements ICommandHandler<LoginCommand, AuthResponse> {
  constructor(
    @Inject(USER_REPOSITORY_PORT) private readonly userRepository: UserRepositoryPort,
    @Inject(TOKEN_SERVICE_PORT) private readonly tokenService: TokenServicePort,
    @Inject(PASSWORD_HASHER_PORT) private readonly passwordHasher: PasswordHasherPort,
  ) {}

  async execute(command: LoginCommand): Promise<AuthResponse> {
    const user = await this.userRepository.findByEmail(
      command.email.toLowerCase().trim(),
    );

    if (!user) throw new InvalidCredentialsException();

    const isValid = await this.passwordHasher.compare(command.password, user.passwordHash);
    if (!isValid) throw new InvalidCredentialsException();

    const token = this.tokenService.generateToken({
      sub: user.id,
      email: user.email,
      username: user.username,
    });

    return { token, user: { id: user.id, email: user.email, username: user.username } };
  }
}
