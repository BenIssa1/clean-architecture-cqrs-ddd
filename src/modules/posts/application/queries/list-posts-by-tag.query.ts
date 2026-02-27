import { IQuery } from '@nestjs/cqrs';

export class ListPostsByTagQuery implements IQuery {
  constructor(
    public readonly tag: string,
    public readonly page: number = 1,
    public readonly limit: number = 10,
  ) {}
}
