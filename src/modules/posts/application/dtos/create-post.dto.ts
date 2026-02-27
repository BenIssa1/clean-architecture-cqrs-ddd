import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength, IsArray, IsOptional, IsUUID, ArrayMaxSize } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Why NestJS is awesome' })
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'A detailed guide on...' })
  @IsString()
  @MinLength(10)
  content: string;

  @ApiPropertyOptional({ example: ['uuid-tag-1', 'uuid-tag-2'], type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMaxSize(10)
  tagIds?: string[];
}
