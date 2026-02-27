import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { GetProfileQuery } from '@users/application/queries/get-profile.query';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '../../../../auth/domain/ports/user.repository.port';
import { User } from '../../../../auth/domain/entities/user.entity';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@QueryHandler(GetProfileQuery)
export class GetProfileHandler implements IQueryHandler<GetProfileQuery, User> {
  constructor(
    @Inject(USER_REPOSITORY_PORT) private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(query: GetProfileQuery): Promise<User> {
    const user = await this.userRepository.findById(query.userId);
    if (!user) throw new ResourceNotFoundException('User not found');
    return user;
  }
}
