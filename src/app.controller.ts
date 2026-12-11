import { Controller, Get } from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';

import { AppService } from './app.service';

import { ResponseMessages } from './common/decorators/response-messages.decorator';
import { ApiSuccessResponse } from './common/decorators/api-success-response.decorator';
import { ErrorResponseDto } from './common/dto/error-response.dto';

@ApiTags('Application')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Check application status',
  })
  @ApiSuccessResponse('string')
  @ApiInternalServerErrorResponse({
    description: 'Internal server error',
    type: ErrorResponseDto,
  })
  @ResponseMessages('Application is running')
  getHello(): string {
    return this.appService.getHello();
  }
}