export type TokenType = 'access' | 'refresh';

export interface JwtPayload {
  /** User ID (Subject) */
  sub: number;
  /** User Email */
  email: string;
  /** User Role */
  role: string;
  /** Token purpose to prevent token type confusion */
  type: TokenType;
  /** Unique Token Identifier for revocation/blacklisting */
  jti?: string;
  /** Session ID (for refresh tokens) */
  sessionId?: number;
  /** Issued At (timestamp in seconds) */
  iat?: number;
  /** Expiration Time (timestamp in seconds) */
  exp?: number;
}

export interface JwtAccessPayload extends JwtPayload {
  type: 'access';
}

export interface JwtRefreshPayload extends JwtPayload {
  type: 'refresh';
  sessionId: number;
}
