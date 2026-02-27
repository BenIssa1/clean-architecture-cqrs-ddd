import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { CreateCommentCommand } from '@posts/application/commands/create-comment.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { COMMENT_REPOSITORY_PORT, CommentRepositoryPort } from '@posts/domain/ports/comment.repository.port';
import { ID_GENERATOR_PORT, IdGeneratorPort } from '@shared/domain/ports/id-generator.port';
import { Comment } from '@posts/domain/entities/comment.entity';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(CreateCommentCommand)
export class CreateCommentHandler implements ICommandHandler<CreateCommentCommand, Comment> {
  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    @Inject(COMMENT_REPOSITORY_PORT) private readonly commentRepository: CommentRepositoryPort,
    @Inject(ID_GENERATOR_PORT) private readonly idGenerator: IdGeneratorPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateCommentCommand): Promise<Comment> {
    const post = await this.postRepository.findById(command.postId);
    if (!post) throw new ResourceNotFoundException('Post not found');
    if (!post.published) throw new ResourceNotFoundException('You can only comment on published posts');

    const comment = Comment.create({
      id: this.idGenerator.generate(),
      content: command.content,
      postId: command.postId,
      authorId: command.authorId,
    });

    await this.commentRepository.save(comment);
    this.eventBus.publishAll(comment.pullDomainEvents());

    return comment;
  }
}
