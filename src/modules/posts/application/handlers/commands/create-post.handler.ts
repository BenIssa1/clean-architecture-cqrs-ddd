import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { CreatePostCommand } from '@posts/application/commands/create-post.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { ID_GENERATOR_PORT, IdGeneratorPort } from '@shared/domain/ports/id-generator.port';
import { Post } from '@posts/domain/entities/post.entity';
import { PostTitle } from '@posts/domain/value-objects/post-title.vo';
import {
  ResourceConflictException,
  ResourceNotFoundException,
} from '@shared/domain/exceptions/domain.exception';

@CommandHandler(CreatePostCommand)
export class CreatePostHandler implements ICommandHandler<CreatePostCommand, Post> {
  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
    @Inject(ID_GENERATOR_PORT) private readonly idGenerator: IdGeneratorPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreatePostCommand): Promise<Post> {
    const slug = new PostTitle(command.title).toSlug();

    const existing = await this.postRepository.findBySlug(slug);
    if (existing) throw new ResourceConflictException(`A post with slug "${slug}" already exists`);

    if (command.tagIds.length > 0) {
      const foundTags = await this.tagRepository.findByIds(command.tagIds);
      if (foundTags.length !== command.tagIds.length) {
        throw new ResourceNotFoundException('One or more tag IDs are invalid');
      }
    }

    const post = Post.create({
      id: this.idGenerator.generate(),
      title: command.title,
      slug,
      content: command.content,
      tagIds: command.tagIds,
      authorId: command.authorId,
    });

    await this.postRepository.save(post);
    this.eventBus.publishAll(post.pullDomainEvents());

    return post;
  }
}
