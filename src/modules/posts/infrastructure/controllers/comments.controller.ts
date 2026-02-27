import {
  Controller, Post, Delete, Body, Param, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';

import { JwtAuthGuard } from '@posts/infrastructure/security/jwt-auth.guard';
import { CurrentUser, AuthenticatedUser } from '@posts/infrastructure/security/current-user.decorator';
import { CreateCommentCommand } from '@posts/application/commands/create-comment.command';
import { DeleteCommentCommand } from '@posts/application/commands/delete-comment.command';
import { CreateCommentDto } from '@posts/application/dtos/create-comment.dto';

@ApiTags('Comments')
@Controller('posts/:postId/comments')
export class CommentsController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a comment to a post' })
  @ApiParam({ name: 'postId', description: 'Post ID' })
  @ApiResponse({ status: 201, description: 'Comment created' })
  createComment(
    @Param('postId') postId: string,
    @Body() dto: CreateCommentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.commandBus.execute(new CreateCommentCommand(postId, user.id, dto.content));
  }

  @Delete(':commentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a comment (author or post owner)' })
  @ApiParam({ name: 'postId', description: 'Post ID' })
  @ApiParam({ name: 'commentId', description: 'Comment ID' })
  @ApiResponse({ status: 204 })
  deleteComment(@Param('commentId') commentId: string, @CurrentUser() user: AuthenticatedUser) {
    return this.commandBus.execute(new DeleteCommentCommand(commentId, user.id));
  }
}
