import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { DeleteCommentCommand } from '@posts/application/commands/delete-comment.command';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { COMMENT_REPOSITORY_PORT, CommentRepositoryPort } from '@posts/domain/ports/comment.repository.port';
import { CommentAuthorizationService } from '@posts/domain/services/comment-authorization.service';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(DeleteCommentCommand)
export class DeleteCommentHandler implements ICommandHandler<DeleteCommentCommand, void> {
  private readonly authz = new CommentAuthorizationService();

  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    @Inject(COMMENT_REPOSITORY_PORT) private readonly commentRepository: CommentRepositoryPort,
  ) {}

  async execute(command: DeleteCommentCommand): Promise<void> {
    const comment = await this.commentRepository.findById(command.commentId);
    if (!comment) throw new ResourceNotFoundException('Comment not found');

    const post = await this.postRepository.findById(comment.postId);
    if (!post) throw new ResourceNotFoundException('Post not found');

    this.authz.assertCanDelete(comment, post, command.requesterId);
    await this.commentRepository.delete(command.commentId);
  }
}
