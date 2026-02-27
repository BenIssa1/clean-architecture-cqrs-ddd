import { ICommand } from '@nestjs/cqrs';

export class UpdatePostCommand implements ICommand {
  constructor(
    public readonly postId: string,
    public readonly requesterId: string,
    public readonly title: string,
    public readonly content: string,
    public readonly tagIds?: string[],
  ) {}
}
