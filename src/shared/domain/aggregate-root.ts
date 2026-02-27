export abstract class AggregateRoot {
  private readonly _domainEvents: object[] = [];

  protected addDomainEvent(event: object): void {
    this._domainEvents.push(event);
  }

  pullDomainEvents(): object[] {
    const events = [...this._domainEvents];
    this._domainEvents.length = 0;
    return events;
  }

  get hasDomainEvents(): boolean {
    return this._domainEvents.length > 0;
  }
}
