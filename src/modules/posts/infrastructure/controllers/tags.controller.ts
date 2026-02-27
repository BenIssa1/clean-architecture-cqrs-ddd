import {
  Controller, Get, Post, Put, Delete, Body, Param, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';

import { JwtAuthGuard } from '@posts/infrastructure/security/jwt-auth.guard';
import { CreateTagCommand } from '@posts/application/commands/create-tag.command';
import { UpdateTagCommand } from '@posts/application/commands/update-tag.command';
import { DeleteTagCommand } from '@posts/application/commands/delete-tag.command';
import { ListTagsQuery } from '@posts/application/queries/list-tags.query';
import { GetTagQuery } from '@posts/application/queries/get-tag.query';
import { CreateTagDto } from '@posts/application/dtos/create-tag.dto';
import { UpdateTagDto } from '@posts/application/dtos/update-tag.dto';

@ApiTags('Tags')
@Controller('tags')
export class TagsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List all tags' })
  listTags() {
    return this.queryBus.execute(new ListTagsQuery());
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a tag by ID' })
  @ApiParam({ name: 'id', description: 'Tag ID' })
  @ApiResponse({ status: 404, description: 'Tag not found' })
  getTag(@Param('id') id: string) {
    return this.queryBus.execute(new GetTagQuery(id));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new tag' })
  @ApiResponse({ status: 201, description: 'Tag created' })
  @ApiResponse({ status: 409, description: 'Tag already exists' })
  createTag(@Body() dto: CreateTagDto) {
    return this.commandBus.execute(new CreateTagCommand(dto.name));
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Rename a tag' })
  @ApiParam({ name: 'id', description: 'Tag ID' })
  updateTag(@Param('id') id: string, @Body() dto: UpdateTagDto) {
    return this.commandBus.execute(new UpdateTagCommand(id, dto.name));
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a tag' })
  @ApiParam({ name: 'id', description: 'Tag ID' })
  @ApiResponse({ status: 204 })
  deleteTag(@Param('id') id: string) {
    return this.commandBus.execute(new DeleteTagCommand(id));
  }
}
