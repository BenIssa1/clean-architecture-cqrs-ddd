export class PostPublishedEvent {
  constructor(
    public readonly postId: string,
    public readonly authorId: string,
    public readonly occurredAt: Date = new Date(),
  ) {}
}
