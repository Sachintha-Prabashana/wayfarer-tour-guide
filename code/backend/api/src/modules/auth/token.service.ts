import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { JwtAccessPayload, JwtRefreshPayload } from './interfaces/jwt-payload.interface.js';
import { AuthTokens } from './interfaces/tokens.interface.js';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generate both access and refresh tokens for a user session.
   */
  async generateAuthTokens(payload: {
    sub: number;
    email: string;
    role: string;
    sessionId?: number;
  }): Promise<AuthTokens> {
    const accessSecret = this.configService.get<string>('auth.jwtSecret');
    const accessExpiration = this.configService.get<string>('auth.jwtAccessExpiration') || '15m';
    const refreshSecret = this.configService.get<string>('auth.jwtRefreshSecret');
    const refreshExpiration = this.configService.get<string>('auth.jwtRefreshExpiration') || '7d';

    const accessPayload: JwtAccessPayload = {
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
      type: 'access',
      jti: crypto.randomUUID(),
    };

    const refreshPayload: JwtRefreshPayload = {
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
      type: 'refresh',
      sessionId: payload.sessionId || 0,
      jti: crypto.randomUUID(),
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessPayload as unknown as Record<string, unknown>, {
        secret: accessSecret,
        expiresIn: accessExpiration as any,
      }),
      this.jwtService.signAsync(refreshPayload as unknown as Record<string, unknown>, {
        secret: refreshSecret,
        expiresIn: refreshExpiration as any,
      }),
    ]);

    return { accessToken, refreshToken };
  }

  /**
   * Verify and decode a refresh token.
   */
  async verifyRefreshToken(token: string): Promise<JwtRefreshPayload> {
    const refreshSecret = this.configService.get<string>('auth.jwtRefreshSecret');
    try {
      const payload = await this.jwtService.verifyAsync<JwtRefreshPayload>(token, {
        secret: refreshSecret,
      });

      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid token purpose');
      }

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  /**
   * Produce a SHA-256 hash of the token for database storage.
   */
  hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  /**
   * Calculate absolute Date for refresh token expiration based on config.
   */
  getRefreshTokenExpiresAt(): Date {
    const duration = this.configService.get<string>('auth.jwtRefreshExpiration') || '7d';
    return new Date(Date.now() + this.parseDurationToMs(duration));
  }

  /**
   * Parse time strings like '15m', '7d', '24h', '3600s' into milliseconds.
   */
  parseDurationToMs(duration: string): number {
    const match = duration.match(/^(\d+)([smhdwy])?$/i);
    if (!match) {
      return 7 * 24 * 60 * 60 * 1000;
    }

    const value = parseInt(match[1], 10);
    const unit = (match[2] || 's').toLowerCase();

    const multipliers: Record<string, number> = {
      s: 1000,
      m: 60 * 1000,
      h: 60 * 60 * 1000,
      d: 24 * 60 * 60 * 1000,
      w: 7 * 24 * 60 * 60 * 1000,
      y: 365 * 24 * 60 * 60 * 1000,
    };

    return value * (multipliers[unit] || 1000);
  }
}
