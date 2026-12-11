import { ApiProperty } from '@nestjs/swagger';

import { PASSWORD_POLICY } from '@common/constants/password-policy.constant';
import { IsValidPassword } from '@common/validators/password.validator';

import { CreateUserDto } from '@modules/users/dto/create-user.dto';

export class RegisterDto extends CreateUserDto {
  @ApiProperty({
    type: String,
    format: 'password',
    writeOnly: true,
    minLength: PASSWORD_POLICY.MIN_LENGTH,
    maxLength: PASSWORD_POLICY.MAX_LENGTH,
  })
  @IsValidPassword()
  password!: string;
}
