import { ApiProperty } from '@nestjs/swagger';

import { AuthTokenDto } from './auth-token.dto';
import { AuthUserDto } from './auth-user.dto';

export class LoginResponseDto extends AuthTokenDto {
  @ApiProperty({
    type: AuthUserDto,
  })
  user!: AuthUserDto;
}
