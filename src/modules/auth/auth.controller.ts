import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiUnauthorizedResponse,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';

import { ApiSuccessResponse } from '@common/decorators/api-success-response.decorator';
import { ResponseMessages } from '@common/decorators/response-messages.decorator';

import { ErrorResponseDto } from '@common/dto/error-response.dto';

import { AuthService } from './auth.service';

import { RegisterDto } from './dto/register.dto';
import { RegisterResponseDto } from './dto/register-response.dto';

import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';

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

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ResponseMessages('Login successful')
  @ApiOperation({
    summary: 'Authenticate a user',
    description:
      'Authenticates an active user with a verified email and returns a JWT access token.',
  })
  @ApiSuccessResponse(LoginResponseDto, HttpStatus.OK)
  @ApiBadRequestResponse({
    description: 'Invalid login data',
    type: ErrorResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Authentication failed',
    type: ErrorResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal server error',
    type: ErrorResponseDto,
  })
  login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(dto);
  }
}
