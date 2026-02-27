import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { RegisterCommand } from '@auth/application/commands/register.command';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@auth/domain/ports/user.repository.port';
import { TOKEN_SERVICE_PORT, TokenServicePort } from '@auth/domain/ports/token.service.port';
import { PASSWORD_HASHER_PORT, PasswordHasherPort } from '@auth/domain/ports/password-hasher.port';
import { ID_GENERATOR_PORT, IdGeneratorPort } from '@shared/domain/ports/id-generator.port';
import { User } from '@auth/domain/entities/user.entity';
import { Email } from '@auth/domain/value-objects/email.vo';
import { Password } from '@auth/domain/value-objects/password.vo';
import { ResourceConflictException } from '@shared/domain/exceptions/domain.exception';
import { AuthResponse } from '@auth/application/responses/auth.response';

@CommandHandler(RegisterCommand)
export class RegisterHandler implements ICommandHandler<RegisterCommand, AuthResponse> {
  constructor(
    @Inject(USER_REPOSITORY_PORT) private readonly userRepository: UserRepositoryPort,
    @Inject(TOKEN_SERVICE_PORT) private readonly tokenService: TokenServicePort,
    @Inject(PASSWORD_HASHER_PORT) private readonly passwordHasher: PasswordHasherPort,
    @Inject(ID_GENERATOR_PORT) private readonly idGenerator: IdGeneratorPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RegisterCommand): Promise<AuthResponse> {
    const email = new Email(command.email);
    new Password(command.password);

    const [existingByEmail, existingByUsername] = await Promise.all([
      this.userRepository.findByEmail(email.toString()),
      this.userRepository.findByUsername(command.username),
    ]);

    if (existingByEmail) throw new ResourceConflictException('This email address is already in use');
    if (existingByUsername) throw new ResourceConflictException('This username is already taken');

    const user = User.create({
      id: this.idGenerator.generate(),
      email: email.toString(),
      username: command.username,
      passwordHash: await this.passwordHasher.hash(command.password),
    });

    await this.userRepository.save(user);
    this.eventBus.publishAll(user.pullDomainEvents());

    const token = this.tokenService.generateToken({
      sub: user.id,
      email: user.email,
      username: user.username,
    });

    return { token, user: { id: user.id, email: user.email, username: user.username } };
  }
}
