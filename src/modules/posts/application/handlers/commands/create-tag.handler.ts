import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { CreateTagCommand } from '@posts/application/commands/create-tag.command';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { ID_GENERATOR_PORT, IdGeneratorPort } from '@shared/domain/ports/id-generator.port';
import { Tag } from '@posts/domain/entities/tag.entity';
import { ResourceConflictException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(CreateTagCommand)
export class CreateTagHandler implements ICommandHandler<CreateTagCommand, Tag> {
  constructor(
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
    @Inject(ID_GENERATOR_PORT) private readonly idGenerator: IdGeneratorPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateTagCommand): Promise<Tag> {
    const slug = Tag.toSlug(command.name);
    const existing = await this.tagRepository.findBySlug(slug);
    if (existing) throw new ResourceConflictException(`Tag "${slug}" already exists`);

    const tag = Tag.create({ id: this.idGenerator.generate(), name: command.name });
    await this.tagRepository.save(tag);
    this.eventBus.publishAll(tag.pullDomainEvents());

    return tag;
  }
}
