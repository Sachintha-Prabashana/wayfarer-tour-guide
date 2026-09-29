export class AuthUserDto {
  id: number;
  email: string;
  name: string;
  role: string;
  avatar: string | null;
  phone: string | null;

  constructor(partial: Partial<AuthUserDto>) {
    Object.assign(this, partial);
  }
}

export class LoginResponseDto {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: AuthUserDto;

  constructor(partial: Partial<LoginResponseDto>) {
    Object.assign(this, partial);
  }
}
