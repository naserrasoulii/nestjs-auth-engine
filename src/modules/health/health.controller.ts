import { Controller, Get } from '@nestjs/common';
import { HealthCheck } from '@nestjs/terminus';

import {
  ApiTags,
  ApiOperation,
  ApiServiceUnavailableResponse,
} from '@nestjs/swagger';

import { ApiSuccessResponse } from '@common/decorators/api-success-response.decorator';
import { ResponseMessages } from '@common/decorators/response-messages.decorator';
import { ErrorResponseDto } from '@common/dto/error-response.dto';

import { HealthService } from './health.service';
import { HealthStatusDto } from './dto/health-status.dto';

@ApiTags('Health')
@ApiServiceUnavailableResponse({
  type: ErrorResponseDto,
  description: 'Service unavailable',
})
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @HealthCheck({
    noCache: true,
    swaggerDocumentation: false,
  })
  @ApiOperation({
    summary: 'Check overall system health',
  })
  @ApiSuccessResponse(HealthStatusDto)
  @ResponseMessages('System is healthy')
  check(): Promise<HealthStatusDto> {
    return this.healthService.checkReadiness();
  }

  @Get('live')
  @HealthCheck({
    noCache: true,
    swaggerDocumentation: false,
  })
  @ApiOperation({
    summary: 'Check application liveness',
  })
  @ApiSuccessResponse(HealthStatusDto)
  @ResponseMessages('Application is running')
  checkLiveness(): Promise<HealthStatusDto> {
    return this.healthService.checkLiveness();
  }

  @Get('ready')
  @HealthCheck({
    noCache: true,
    swaggerDocumentation: false,
  })
  @ApiOperation({
    summary: 'Check application readiness',
  })
  @ApiSuccessResponse(HealthStatusDto)
  @ResponseMessages('Application is ready')
  checkReadiness(): Promise<HealthStatusDto> {
    return this.healthService.checkReadiness();
  }
}
