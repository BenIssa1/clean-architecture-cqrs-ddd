import { IQuery } from '@nestjs/cqrs';

export class GetPostQuery implements IQuery {
  constructor(public readonly slug: string) {}
}
