import { Controller, Post, Get, Delete, Body, Param, HttpCode, HttpStatus, Ip, Headers, ParseIntPipe } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/request/login.dto.js';
import { RefreshTokenDto } from './dto/request/refresh-token.dto.js';
import { LoginResponseDto } from './dto/response/login-response.dto.js';
import { Public, CurrentUser } from '../../common/decorators/index.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Ip() ipAddress: string,
    @Headers('user-agent') userAgent?: string,
  ): Promise<LoginResponseDto> {
    return this.authService.login(dto, { ipAddress, userAgent });
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Body() dto: RefreshTokenDto,
    @Ip() ipAddress: string,
    @Headers('user-agent') userAgent?: string,
  ): Promise<LoginResponseDto> {
    return this.authService.refreshTokens(dto.refreshToken, { ipAddress, userAgent });
  }

  @Public()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Body() dto: RefreshTokenDto): Promise<{ message: string }> {
    return this.authService.logout(dto.refreshToken);
  }

  @Post('logout-all')
  @HttpCode(HttpStatus.OK)
  async logoutAll(@CurrentUser('id') userId: number): Promise<{ message: string }> {
    return this.authService.logoutAll(userId);
  }

  @Get('sessions')
  async getMySessions(@CurrentUser('id') userId: number) {
    return this.authService.getUserActiveSessions(userId);
  }

  @Delete('sessions/:sessionId')
  async revokeSession(
    @CurrentUser('id') userId: number,
    @Param('sessionId', ParseIntPipe) sessionId: number,
  ): Promise<{ message: string }> {
    return this.authService.revokeSessionById(userId, sessionId);
  }
}
