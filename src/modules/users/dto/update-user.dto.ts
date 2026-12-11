import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

import { Trim } from '@common/decorators/trim.decorator';

import type { UpdateUserInput } from '../interfaces/update-user.interface';

export class UpdateUserDto implements UpdateUserInput {
  @ApiPropertyOptional({
    example: 'Naser',
    maxLength: 100,
  })
  @ValidateIf((_object: unknown, value: unknown) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({
    example: 'Rasouli',
    maxLength: 100,
  })
  @ValidateIf((_object: unknown, value: unknown) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName?: string;
}
