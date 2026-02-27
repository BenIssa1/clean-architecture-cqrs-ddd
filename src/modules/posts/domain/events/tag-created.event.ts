export class TagCreatedEvent {
  constructor(
    public readonly tagId: string,
    public readonly name: string,
    public readonly slug: string,
    public readonly occurredAt: Date = new Date(),
  ) {}
}
