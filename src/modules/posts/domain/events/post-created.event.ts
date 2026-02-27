export class PostCreatedEvent {
  constructor(
    public readonly postId: string,
    public readonly title: string,
    public readonly slug: string,
    public readonly authorId: string,
    public readonly occurredAt: Date = new Date(),
  ) {}
}
