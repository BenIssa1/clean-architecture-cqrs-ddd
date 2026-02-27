import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

import { AuthModule } from '../auth/auth.module';
import { UsersController } from './infrastructure/controllers/users.controller';
import { GetProfileHandler } from './application/handlers/queries/get-profile.handler';

@Module({
  imports: [CqrsModule, AuthModule],
  controllers: [UsersController],
  providers: [GetProfileHandler],
})
export class UsersModule {}
