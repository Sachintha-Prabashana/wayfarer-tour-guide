export type UserRole = 'ADMIN' | 'GUIDE' | 'TOURIST';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  avatar: string | null;
  phone: string | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: AuthUser;
}
