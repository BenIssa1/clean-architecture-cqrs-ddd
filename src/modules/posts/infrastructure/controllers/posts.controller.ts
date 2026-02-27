import {
  Controller, Get, Post, Put, Delete, Patch, Body, Param, Query,
  UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';

import { JwtAuthGuard } from '@posts/infrastructure/security/jwt-auth.guard';
import { CurrentUser, AuthenticatedUser } from '@posts/infrastructure/security/current-user.decorator';
import { CreatePostCommand } from '@posts/application/commands/create-post.command';
import { UpdatePostCommand } from '@posts/application/commands/update-post.command';
import { DeletePostCommand } from '@posts/application/commands/delete-post.command';
import { PublishPostCommand } from '@posts/application/commands/publish-post.command';
import { ListPostsQuery } from '@posts/application/queries/list-posts.query';
import { GetPostQuery } from '@posts/application/queries/get-post.query';
import { UpdatePostTagsCommand } from '@posts/application/commands/update-post-tags.command';
import { CreatePostDto } from '@posts/application/dtos/create-post.dto';
import { UpdatePostDto } from '@posts/application/dtos/update-post.dto';
import { UpdatePostTagsDto } from '@posts/application/dtos/update-post-tags.dto';

@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List published posts (paginated)' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  listPosts(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.queryBus.execute(new ListPostsQuery(+page, +limit));
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a post with its comments' })
  @ApiParam({ name: 'slug', description: 'Post slug' })
  getPost(@Param('slug') slug: string) {
    return this.queryBus.execute(new GetPostQuery(slug));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new post' })
  @ApiResponse({ status: 201, description: 'Post created' })
  createPost(@Body() dto: CreatePostDto, @CurrentUser() user: AuthenticatedUser) {
    return this.commandBus.execute(
      new CreatePostCommand(user.id, dto.title, dto.content, dto.tagIds ?? []),
    );
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a post (author only)' })
  updatePost(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.commandBus.execute(
      new UpdatePostCommand(id, user.id, dto.title, dto.content, dto.tagIds),
    );
  }

  @Patch(':id/tags')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Replace all tags of a post (author only)' })
  @ApiParam({ name: 'id', description: 'Post ID' })
  updatePostTags(
    @Param('id') id: string,
    @Body() dto: UpdatePostTagsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.commandBus.execute(new UpdatePostTagsCommand(id, user.id, dto.tagIds));
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a post (author only)' })
  @ApiResponse({ status: 204 })
  deletePost(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.commandBus.execute(new DeletePostCommand(id, user.id));
  }

  @Patch(':id/publish')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publish a post (author only)' })
  publishPost(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.commandBus.execute(new PublishPostCommand(id, user.id));
  }
}
