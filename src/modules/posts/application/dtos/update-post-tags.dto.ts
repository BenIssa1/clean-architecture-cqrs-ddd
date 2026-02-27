import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID, ArrayMaxSize } from 'class-validator';

export class UpdatePostTagsDto {
  @ApiProperty({ example: ['uuid-tag-1', 'uuid-tag-2'], type: [String] })
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMaxSize(10)
  tagIds: string[];
}
