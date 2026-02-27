import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';

import { POST_REPOSITORY_PORT } from './domain/ports/post.repository.port';
import { COMMENT_REPOSITORY_PORT } from './domain/ports/comment.repository.port';
import { TAG_REPOSITORY_PORT } from './domain/ports/tag.repository.port';

import { PostOrmEntity } from './infrastructure/orm/post.orm-entity';
import { CommentOrmEntity } from './infrastructure/orm/comment.orm-entity';
import { TagOrmEntity } from './infrastructure/orm/tag.orm-entity';

import { PostRepository } from './infrastructure/repositories/post.repository';
import { CommentRepository } from './infrastructure/repositories/comment.repository';
import { TagRepository } from './infrastructure/repositories/tag.repository';

import { PostsController } from './infrastructure/controllers/posts.controller';
import { CommentsController } from './infrastructure/controllers/comments.controller';
import { TagsController } from './infrastructure/controllers/tags.controller';

import { CreatePostHandler } from './application/handlers/commands/create-post.handler';
import { UpdatePostHandler } from './application/handlers/commands/update-post.handler';
import { UpdatePostTagsHandler } from './application/handlers/commands/update-post-tags.handler';
import { DeletePostHandler } from './application/handlers/commands/delete-post.handler';
import { PublishPostHandler } from './application/handlers/commands/publish-post.handler';
import { CreateCommentHandler } from './application/handlers/commands/create-comment.handler';
import { DeleteCommentHandler } from './application/handlers/commands/delete-comment.handler';
import { CreateTagHandler } from './application/handlers/commands/create-tag.handler';
import { UpdateTagHandler } from './application/handlers/commands/update-tag.handler';
import { DeleteTagHandler } from './application/handlers/commands/delete-tag.handler';

import { ListPostsHandler } from './application/handlers/queries/list-posts.handler';
import { GetPostHandler } from './application/handlers/queries/get-post.handler';
import { ListPostsByTagHandler } from './application/handlers/queries/list-posts-by-tag.handler';
import { ListTagsHandler } from './application/handlers/queries/list-tags.handler';
import { GetTagHandler } from './application/handlers/queries/get-tag.handler';

import { PostCreatedHandler } from './application/handlers/events/post-created.handler';
import { PostPublishedHandler } from './application/handlers/events/post-published.handler';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([PostOrmEntity, CommentOrmEntity, TagOrmEntity]),
  ],
  controllers: [PostsController, CommentsController, TagsController],
  providers: [
    { provide: POST_REPOSITORY_PORT, useClass: PostRepository },
    { provide: COMMENT_REPOSITORY_PORT, useClass: CommentRepository },
    { provide: TAG_REPOSITORY_PORT, useClass: TagRepository },

    // Post commands
    CreatePostHandler,
    UpdatePostHandler,
    UpdatePostTagsHandler,
    DeletePostHandler,
    PublishPostHandler,

    // Comment commands
    CreateCommentHandler,
    DeleteCommentHandler,

    // Tag commands
    CreateTagHandler,
    UpdateTagHandler,
    DeleteTagHandler,

    // Post queries
    ListPostsHandler,
    GetPostHandler,
    ListPostsByTagHandler,

    // Tag queries
    ListTagsHandler,
    GetTagHandler,

    // Events
    PostCreatedHandler,
    PostPublishedHandler,
  ],
})
export class PostsModule {}
