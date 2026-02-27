import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class CreateTagDto {
  @ApiProperty({ example: 'NestJS' })
  @IsString()
  @MinLength(2)
  @MaxLength(30)
  name: string;
}
