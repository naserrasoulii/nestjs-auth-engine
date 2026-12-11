import { ApiProperty } from '@nestjs/swagger';

import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

import { NormalizeEmail } from '@common/decorators/normalize-email.decorator';

import { PASSWORD_POLICY } from '@common/constants/password-policy.constant';

export class LoginDto {
  @ApiProperty({
    example: 'active@naserrasouli.ir',
    maxLength: 254,
  })
  @NormalizeEmail()
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({
    type: String,
    format: 'password',
    writeOnly: true,
    maxLength: PASSWORD_POLICY.MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(PASSWORD_POLICY.MAX_LENGTH)
  password!: string;
}
