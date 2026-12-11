import { ApiProperty } from '@nestjs/swagger';

import { BaseResponseDto } from './base-response.dto';

export class SuccessResponseDto extends BaseResponseDto {
  @ApiProperty({
    type: Boolean,
    example: true,
  })
  status!: true;
}
