import {
  Injectable,
  UnauthorizedException,
  Logger,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { AuthRepository } from './auth.repository.js';
import { TokenService } from './token.service.js';
import { comparePasswords } from '../../common/utils/hash.util.js';
import { LoginDto } from './dto/request/login.dto.js';
import { LoginResponseDto, AuthUserDto } from './dto/response/login-response.dto.js';
import { ClientMetadata } from './interfaces/client-metadata.interface.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    private readonly authRepository: AuthRepository,
    private readonly tokenService: TokenService,
  ) {}

  /**
   * Authenticate user with email and password and issue tokens.
   */
  async login(dto: LoginDto, metadata?: ClientMetadata): Promise<LoginResponseDto> {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated. Please contact support.');
    }

    const isPasswordValid = await comparePasswords(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate Tokens
    const tokens = await this.tokenService.generateAuthTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    // Hash refresh token for secure database storage
    const refreshTokenHash = this.tokenService.hashToken(tokens.refreshToken);
    const expiresAt = this.tokenService.getRefreshTokenExpiresAt();

    await this.authRepository.createSession({
      userId: user.id,
      refreshTokenHash,
      expiresAt,
      ipAddress: metadata?.ipAddress,
      deviceName: dto.deviceName || metadata?.userAgent,
      deviceType: dto.deviceType || metadata?.deviceType,
      location: metadata?.location,
    });

    this.logger.log(`User logged in successfully: ${user.email}`);

    return new LoginResponseDto({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      tokenType: 'Bearer',
      user: new AuthUserDto({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
      }),
    });
  }

  /**
   * Rotate Refresh Token & generate new token pair (Refresh Token Rotation).
   */
  async refreshTokens(refreshToken: string, metadata?: ClientMetadata): Promise<LoginResponseDto> {
    // 1. Verify token signature and claims
    const payload = await this.tokenService.verifyRefreshToken(refreshToken);

    // 2. Hash token to look up database session
    const tokenHash = this.tokenService.hashToken(refreshToken);
    const session = await this.authRepository.findSessionByTokenHash(tokenHash);

    // 3. Security Check: Token Reuse Detection
    if (!session || session.revokedAt) {
      // Possible token theft / replay attack: revoke all user sessions
      await this.authRepository.revokeAllUserSessions(payload.sub);
      this.logger.warn(
        `Revoked or nonexistent session token used for user ${payload.sub}. Invalidating all user sessions.`,
      );
      throw new UnauthorizedException('Session has been revoked or expired. Please log in again.');
    }

    // 4. Check if session has expired
    if (new Date() > session.expiresAt) {
      await this.authRepository.revokeSession(session.id);
      throw new UnauthorizedException('Session has expired. Please log in again.');
    }

    // 5. Revoke the old session (Single-use refresh token)
    await this.authRepository.revokeSession(session.id);

    // 6. Fetch user to verify account status
    const user = await this.usersService.findById(payload.sub);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User account is invalid or deactivated');
    }

    // 7. Issue new token pair
    const tokens = await this.tokenService.generateAuthTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    const newRefreshTokenHash = this.tokenService.hashToken(tokens.refreshToken);
    const newExpiresAt = this.tokenService.getRefreshTokenExpiresAt();

    // 8. Store new session
    await this.authRepository.createSession({
      userId: user.id,
      refreshTokenHash: newRefreshTokenHash,
      expiresAt: newExpiresAt,
      ipAddress: metadata?.ipAddress || session.ipAddress || undefined,
      deviceName: metadata?.deviceName || session.deviceName || undefined,
      deviceType: metadata?.deviceType || session.deviceType || undefined,
      location: metadata?.location || session.location || undefined,
    });

    return new LoginResponseDto({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      tokenType: 'Bearer',
      user: new AuthUserDto({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
      }),
    });
  }

  /**
   * Log out user from current session by revoking refresh token.
   */
  async logout(refreshToken: string): Promise<{ message: string }> {
    const tokenHash = this.tokenService.hashToken(refreshToken);
    const session = await this.authRepository.findSessionByTokenHash(tokenHash);

    if (session && !session.revokedAt) {
      await this.authRepository.revokeSession(session.id);
    }

    return { message: 'Logged out successfully' };
  }

  /**
   * Log out user from all active sessions (e.g., password change or security alert).
   */
  async logoutAll(userId: number): Promise<{ message: string }> {
    await this.authRepository.revokeAllUserSessions(userId);
    return { message: 'Logged out from all sessions successfully' };
  }

  /**
   * Retrieve active sessions for the user.
   */
  async getUserActiveSessions(userId: number) {
    const sessions = await this.authRepository.findActiveSessionsByUserId(userId);
    return sessions.map((s) => ({
      id: s.id,
      deviceName: s.deviceName || 'Web Browser',
      deviceType: s.deviceType || 'Desktop',
      ipAddress: s.ipAddress || 'Unknown',
      location: s.location || 'Local',
      createdAt: s.createdAt,
      expiresAt: s.expiresAt,
    }));
  }

  /**
   * Revoke a specific user session by id.
   */
  async revokeSessionById(userId: number, sessionId: number): Promise<{ message: string }> {
    await this.authRepository.revokeUserSessionById(userId, sessionId);
    return { message: 'Session revoked successfully' };
  }
}
