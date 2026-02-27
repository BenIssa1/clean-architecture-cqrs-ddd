import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { DeleteTagCommand } from '@posts/application/commands/delete-tag.command';
import { TAG_REPOSITORY_PORT, TagRepositoryPort } from '@posts/domain/ports/tag.repository.port';
import { ResourceNotFoundException } from '@shared/domain/exceptions/domain.exception';

@CommandHandler(DeleteTagCommand)
export class DeleteTagHandler implements ICommandHandler<DeleteTagCommand, void> {
  constructor(
    @Inject(TAG_REPOSITORY_PORT) private readonly tagRepository: TagRepositoryPort,
  ) {}

  async execute(command: DeleteTagCommand): Promise<void> {
    const tag = await this.tagRepository.findById(command.tagId);
    if (!tag) throw new ResourceNotFoundException('Tag not found');
    await this.tagRepository.delete(command.tagId);
  }
}
