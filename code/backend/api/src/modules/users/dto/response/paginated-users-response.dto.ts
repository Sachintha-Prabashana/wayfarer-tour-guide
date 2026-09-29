import { UserProfileResponseDto } from './user-profile-response.dto.js';

export class PaginatedUsersResponseDto {
  data: UserProfileResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedUsersResponseDto>) {
    Object.assign(this, partial);
  }
}
