import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { UpdatePostCommand } from '@posts/application/commands/update-post.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { Post } from '@posts/domain/entities/post.entity';
import { PostTitle } from '@posts/domain/value-objects/post-title.vo';
import { PostAuthorizationService } from '@posts/domain/services/post-authorization.service';
import {
  ResourceNotFoundException,
} from '@shared/domain/exceptions/domain.exception';

@CommandHandler(UpdatePostCommand)
export class UpdatePostHandler implements ICommandHandler<UpdatePostCommand, Post> {
  private readonly authz = new PostAuthorizationService();

  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(command: UpdatePostCommand): Promise<Post> {
    const post = await this.postRepository.findById(command.postId);
    if (!post) throw new ResourceNotFoundException('Post not found');

    this.authz.assertCanModify(post, command.requesterId);

    if (command.tagIds && command.tagIds.length > 0) {
      const foundTags = await this.tagRepository.findByIds(command.tagIds);
      if (foundTags.length !== command.tagIds.length) {
        throw new ResourceNotFoundException('One or more tag IDs are invalid');
      }
    }

    const newSlug = new PostTitle(command.title).toSlug();
    const updated = post.update({
      title: command.title,
      content: command.content,
      slug: newSlug,
      tagIds: command.tagIds,
    });
    await this.postRepository.save(updated);

    return updated;
  }
}
