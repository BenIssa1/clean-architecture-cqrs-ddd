import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { GetPostQuery } from '@posts/application/queries/get-post.query';
import { POST_REPOSITORY_PORT, PostRepositoryPort } from '@posts/domain/ports/post.repository.port';
import { COMMENT_REPOSITORY_PORT, CommentRepositoryPort } from '@posts/domain/ports/comment.repository.port';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';
import { Post } from '@posts/domain/entities/post.entity';
import { Comment } from '@posts/domain/entities/comment.entity';
import { Tag } from '@posts/domain/entities/tag.entity';

export interface PostWithDetails {
  post: Post;
  tags: Tag[];
  comments: Comment[];
}

@QueryHandler(GetPostQuery)
export class GetPostHandler implements IQueryHandler<GetPostQuery, PostWithDetails> {
  constructor(
    @Inject(POST_REPOSITORY_PORT) private readonly postRepository: PostRepositoryPort,
    @Inject(COMMENT_REPOSITORY_PORT) private readonly commentRepository: CommentRepositoryPort,
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(query: GetPostQuery): Promise<PostWithDetails> {
    const post = await this.postRepository.findBySlug(query.slug);
    if (!post) throw new ResourceNotFoundException('Post not found');

    const [tags, comments] = await Promise.all([
      this.tagRepository.findByIds(post.tagIds),
      this.commentRepository.findByPostId(post.id),
    ]);

    return { post, tags, comments };
  }
}
