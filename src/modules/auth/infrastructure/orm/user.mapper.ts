import { User } from '@auth/domain/entities/user.entity';
import { UserOrmEntity } from './user.orm-entity';

export class UserMapper {
  static toDomain(orm: UserOrmEntity): User {
    return User.reconstitute({
      id: orm.id,
      email: orm.email,
      username: orm.username,
      passwordHash: orm.passwordHash,
      bio: orm.bio,
      createdAt: orm.createdAt,
    });
  }

  static toOrm(domain: User): UserOrmEntity {
    const orm = new UserOrmEntity();
    orm.id = domain.id;
    orm.email = domain.email;
    orm.username = domain.username;
    orm.passwordHash = domain.passwordHash;
    orm.bio = domain.bio;
    orm.createdAt = domain.createdAt;
    return orm;
  }
}
