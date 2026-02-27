import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { PostPublishedEvent } from '@posts/domain/events/post-published.event';

@EventsHandler(PostPublishedEvent)
export class PostPublishedHandler implements IEventHandler<PostPublishedEvent> {
  private readonly logger = new Logger(PostPublishedHandler.name);

  handle(event: PostPublishedEvent): void {
    this.logger.log(`Post published — id: ${event.postId}`);
  }
}
