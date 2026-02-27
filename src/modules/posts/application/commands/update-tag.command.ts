import { ICommand } from '@nestjs/cqrs';

export class UpdateTagCommand implements ICommand {
  constructor(
    public readonly tagId: string,
    public readonly name: string,
  ) {}
}
