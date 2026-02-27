import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { DeletePostCommand } from '@posts/application/commands/delete-post.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { PostAuthorizationService } from '@posts/domain/services/post-authorization.service';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(DeletePostCommand)
export class DeletePostHandler implements ICommandHandler<DeletePostCommand, void> {
  private readonly authz = new PostAuthorizationService();

  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
  ) {}

  async execute(command: DeletePostCommand): Promise<void> {
    const post = await this.postRepository.findById(command.postId);
    if (!post) throw new ResourceNotFoundException('Post not found');

    this.authz.assertCanModify(post, command.requesterId);
    await this.postRepository.delete(command.postId);
  }
}
