import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { UpdateTagCommand } from '@posts/application/commands/update-tag.command';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { Tag } from '@posts/domain/entities/tag.entity';
import {
  ResourceNotFoundException,
  ResourceConflictException,
} from '@shared/domain/exceptions/domain.exception';

@CommandHandler(UpdateTagCommand)
export class UpdateTagHandler implements ICommandHandler<UpdateTagCommand, Tag> {
  constructor(
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(command: UpdateTagCommand): Promise<Tag> {
    const tag = await this.tagRepository.findById(command.tagId);
    if (!tag) throw new ResourceNotFoundException('Tag not found');

    const newSlug = Tag.toSlug(command.name);
    if (newSlug !== tag.slug) {
      const existing = await this.tagRepository.findBySlug(newSlug);
      if (existing) throw new ResourceConflictException(`Tag "${newSlug}" already exists`);
    }

    const updated = tag.rename(command.name);
    await this.tagRepository.save(updated);
    return updated;
  }
}
