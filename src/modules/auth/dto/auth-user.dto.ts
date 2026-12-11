import { ApiProperty } from '@nestjs/swagger';

import { UserStatus } from '@generated/prisma/client';

export class AuthUserDto {
  @ApiProperty({
    type: String,
    format: 'uuid',
  })
  id!: string;

  @ApiProperty({
    example: 'active@naserrasouli.ir',
  })
  email!: string;

  @ApiProperty({
    example: 'Naser',
  })
  firstName!: string;

  @ApiProperty({
    example: 'Rasouli',
  })
  lastName!: string;

  @ApiProperty({
    enum: UserStatus,
    enumName: 'UserStatus',
  })
  status!: UserStatus;

  @ApiProperty({
    type: String,
    format: 'date-time',
    nullable: true,
  })
  emailVerifiedAt!: Date | null;

  @ApiProperty({
    type: String,
    format: 'date-time',
  })
  createdAt!: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
  })
  updatedAt!: Date;
}
