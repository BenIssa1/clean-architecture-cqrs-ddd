import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class UpdateTagDto {
  @ApiProperty({ example: 'TypeScript' })
  @IsString()
  @MinLength(2)
  @MaxLength(30)
  name: string;
}
