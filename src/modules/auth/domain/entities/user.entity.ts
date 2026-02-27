import { AggregateRoot } from '@shared/domain/aggregate-root';
import { Email } from '@auth/domain/value-objects/email.vo';
import { Username } from '@auth/domain/value-objects/username.vo';
import { UserRegisteredEvent } from '@auth/domain/events/user-registered.event';

interface UserProps {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  bio: string | null;
  createdAt: Date;
}

export class User extends AggregateRoot {
  private constructor(private readonly props: UserProps) {
    super();
  }

  get id(): string { return this.props.id; }
  get email(): string { return this.props.email; }
  get username(): string { return this.props.username; }
  get passwordHash(): string { return this.props.passwordHash; }
  get bio(): string | null { return this.props.bio; }
  get createdAt(): Date { return this.props.createdAt; }

  static create(props: {
    id: string;
    email: string;
    username: string;
    passwordHash: string;
    bio?: string;
  }): User {
    new Email(props.email);
    new Username(props.username);

    const user = new User({
      id: props.id,
      email: new Email(props.email).toString(),
      username: props.username,
      passwordHash: props.passwordHash,
      bio: props.bio ?? null,
      createdAt: new Date(),
    });

    user.addDomainEvent(
      new UserRegisteredEvent(user.id, user.email, user.username),
    );

    return user;
  }

  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  updateBio(bio: string): User {
    return new User({ ...this.props, bio });
  }
}
