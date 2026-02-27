import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { USER_REPOSITORY_PORT } from './domain/ports/user.repository.port';
import { TOKEN_SERVICE_PORT } from './domain/ports/token.service.port';
import { PASSWORD_HASHER_PORT } from './domain/ports/password-hasher.port';

import { UserOrmEntity } from './infrastructure/orm/user.orm-entity';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { JwtTokenService } from './infrastructure/security/jwt-token.service';
import { BcryptPasswordHasher } from './infrastructure/security/bcrypt-password-hasher';
import { JwtStrategy } from './infrastructure/security/jwt.strategy';
import { JwtAuthGuard } from './infrastructure/security/jwt-auth.guard';
import { AuthController } from './infrastructure/controllers/auth.controller';

import { RegisterHandler } from './application/handlers/commands/register.handler';
import { LoginHandler } from './application/handlers/commands/login.handler';
import { UserRegisteredHandler } from './application/handlers/events/user-registered.handler';

@Module({
  imports: [
    CqrsModule,
    PassportModule,
    TypeOrmModule.forFeature([UserOrmEntity]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET', 'changeme'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN', '7d') },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    { provide: USER_REPOSITORY_PORT, useClass: UserRepository },
    { provide: TOKEN_SERVICE_PORT, useClass: JwtTokenService },
    { provide: PASSWORD_HASHER_PORT, useClass: BcryptPasswordHasher },
    JwtStrategy,
    JwtAuthGuard,
    RegisterHandler,
    LoginHandler,
    UserRegisteredHandler,
  ],
  exports: [USER_REPOSITORY_PORT, JwtAuthGuard, PassportModule, JwtModule],
})
export class AuthModule {}
