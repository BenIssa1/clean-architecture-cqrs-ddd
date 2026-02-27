import { ICommand } from '@nestjs/cqrs';

export class DeleteCommentCommand implements ICommand {
  constructor(
    public readonly commentId: string,
    public readonly requesterId: string,
  ) {}
}
