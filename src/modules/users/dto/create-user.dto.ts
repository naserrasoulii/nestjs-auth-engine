import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

import { Trim } from '@common/decorators/trim.decorator';
import { NormalizeEmail } from '@common/decorators/normalize-email.decorator';

import type { CreateUserInput } from '../interfaces/create-user.interface';

export class CreateUserDto implements CreateUserInput {
  @ApiProperty({
    example: 'user@example.com',
    maxLength: 254,
  })
  @NormalizeEmail()
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({
    example: 'Naser',
    maxLength: 100,
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName!: string;

  @ApiProperty({
    example: 'Rasouli',
    maxLength: 100,
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName!: string;
}
