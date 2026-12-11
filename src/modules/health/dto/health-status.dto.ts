import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HealthStatusDto {
  @ApiProperty({
    type: String,
    enum: ['up'],
  })
  application!: 'up';

  @ApiPropertyOptional({
    type: String,
    enum: ['up'],
  })
  database?: 'up';
}
