import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength, IsArray, IsOptional, IsUUID, ArrayMaxSize } from 'class-validator';

export class UpdatePostDto {
  @ApiProperty({ example: 'Updated title' })
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'Updated content...' })
  @IsString()
  @MinLength(10)
  content: string;

  @ApiPropertyOptional({ example: ['uuid-tag-1'], type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMaxSize(10)
  tagIds?: string[];
}
