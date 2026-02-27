import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { PublishPostCommand } from '@posts/application/commands/publish-post.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { Post } from '@posts/domain/entities/post.entity';
import { PostAuthorizationService } from '@posts/domain/services/post-authorization.service';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(PublishPostCommand)
export class PublishPostHandler implements ICommandHandler<PublishPostCommand, Post> {
  private readonly authz = new PostAuthorizationService();

  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: PublishPostCommand): Promise<Post> {
    const post = await this.postRepository.findById(command.postId);
    if (!post) throw new ResourceNotFoundException('Post not found');

    this.authz.assertCanModify(post, command.requesterId);

    const published = post.publish();
    await this.postRepository.save(published);
    this.eventBus.publishAll(published.pullDomainEvents());

    return published;
  }
}
