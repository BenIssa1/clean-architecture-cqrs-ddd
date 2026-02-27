import { ICommand } from '@nestjs/cqrs';

export class CreateCommentCommand implements ICommand {
  constructor(
    public readonly postId: string,
    public readonly authorId: string,
    public readonly content: string,
  ) {}
}
