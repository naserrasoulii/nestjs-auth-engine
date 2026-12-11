import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';

import { ApiSuccessResponse } from '@common/decorators/api-success-response.decorator';
import { ResponseMessages } from '@common/decorators/response-messages.decorator';

import { ErrorResponseDto } from '@common/dto/error-response.dto';

import { AuthService } from './auth.service';

import { RegisterDto } from './dto/register.dto';
import { RegisterResponseDto } from './dto/register-response.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ResponseMessages('User registered successfully')
  @ApiOperation({
    summary: 'Register a new user',
    description:
      'Creates a user and a local account with pending email verification.',
  })
  @ApiSuccessResponse(RegisterResponseDto, HttpStatus.CREATED)
  @ApiBadRequestResponse({
    description: 'Invalid registration data',
    type: ErrorResponseDto,
  })
  @ApiConflictResponse({
    description: 'Email address already exists',
    type: ErrorResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal server error',
    type: ErrorResponseDto,
  })
  register(@Body() dto: RegisterDto): Promise<RegisterResponseDto> {
    return this.authService.register(dto);
  }
}
