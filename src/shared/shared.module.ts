import { Global, Module } from '@nestjs/common';
import { ID_GENERATOR_PORT } from '@shared/domain/ports/id-generator.port';
import { UuidIdGenerator } from '@shared/infrastructure/services/uuid-id-generator';

@Global()
@Module({
  providers: [{ provide: ID_GENERATOR_PORT, useClass: UuidIdGenerator }],
  exports: [ID_GENERATOR_PORT],
})
export class SharedModule {}
