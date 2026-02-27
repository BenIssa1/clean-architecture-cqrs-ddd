import { IQuery } from '@nestjs/cqrs';

export class ListPostsQuery implements IQuery {
  constructor(
    public readonly page: number = 1,
    public readonly limit: number = 10,
  ) {}
}
