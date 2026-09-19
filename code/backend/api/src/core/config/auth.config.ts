import { registerAs } from '@nestjs/config';

export const authConfig = registerAs('auth', () => ({
  jwtSecret: process.env.JWT_SECRET!,
  jwtAccessExpiration: process.env.JWT_ACCESS_EXPIRATION!,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET!,
  jwtRefreshExpiration: process.env.JWT_REFRESH_EXPIRATION!,
}));
