import type { TokenType } from '../enums/token-type.enum';

export interface JwtPayload {
  sub: string;
  type: TokenType;
  jti: string;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export type AccessTokenClaims = Pick<JwtPayload, 'sub' | 'type' | 'jti'>;
