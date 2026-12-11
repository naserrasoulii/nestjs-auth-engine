import { randomUUID } from 'node:crypto';

import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';

import { JwtService } from '@nestjs/jwt';

import { authConfig } from '@config/auth.config';

import { TokenType } from '../enums/token-type.enum';

import type { AccessTokenClaims } from '../interfaces/jwt-payload.interface';

import type { AuthTokenDto } from '../dto/auth-token.dto';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,

    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  async generateAccessToken(userId: string): Promise<AuthTokenDto> {
    const payload: AccessTokenClaims = {
      sub: userId,
      type: TokenType.ACCESS,
      jti: randomUUID(),
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn: this.config.accessExpiresIn,
    };
  }
}
