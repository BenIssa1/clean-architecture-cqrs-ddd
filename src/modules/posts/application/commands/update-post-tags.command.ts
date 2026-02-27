import { ICommand } from '@nestjs/cqrs';

export class UpdatePostTagsCommand implements ICommand {
  constructor(
    public readonly postId: string,
    public readonly requesterId: string,
    public readonly tagIds: string[],
  ) {}
}
