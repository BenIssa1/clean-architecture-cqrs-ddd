import { ICommand } from '@nestjs/cqrs';

export class PublishPostCommand implements ICommand {
  constructor(
    public readonly postId: string,
    public readonly requesterId: string,
  ) {}
}
