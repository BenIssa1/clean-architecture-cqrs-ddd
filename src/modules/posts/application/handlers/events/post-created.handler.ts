import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { PostCreatedEvent } from '@posts/domain/events/post-created.event';

@EventsHandler(PostCreatedEvent)
export class PostCreatedHandler implements IEventHandler<PostCreatedEvent> {
  private readonly logger = new Logger(PostCreatedHandler.name);

  handle(event: PostCreatedEvent): void {
    this.logger.log(`Post created — id: ${event.postId}, slug: ${event.slug}`);
  }
}
