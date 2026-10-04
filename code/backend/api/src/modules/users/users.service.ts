import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
  Inject,
  forwardRef,
  Logger,
} from '@nestjs/common';
import { UserRepository } from './users.repository.js';
import { AuthService } from '../auth/auth.service.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { hashPassword, comparePasswords } from '../../common/utils/hash.util.js';
import { Role } from '../../common/enums/index.js';
import 'multer';
import {
  RegisterUserDto,
  UpdateProfileDto,
  ChangePasswordDto,
  UpdateUserStatusDto,
  UserQueryDto,
} from './dto/requests/index.js';
import {
  RegisterUserResponseDto,
  UserProfileResponseDto,
  PublicProfileResponseDto,
  MessageResponseDto,
  PaginatedUsersResponseDto,
} from './dto/response/index.js';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    private readonly usersRepository: UserRepository,
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /**
   * Register a new user.
   */
  async register(dto: RegisterUserDto): Promise<RegisterUserResponseDto> {
    const existingUser = await this.usersRepository.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await hashPassword(dto.password);

    const newUser = await this.usersRepository.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      phone: dto.phone,
      role: Role.TOURIST,
    });

    this.logger.log(`User created: ${newUser.email}`);

    return new RegisterUserResponseDto({
      message: 'User registered successfully. Please log in.',
    });
  }

  /**
   * Get authenticated user's own profile.
   */
  async getProfile(userId: number): Promise<UserProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return new UserProfileResponseDto(user);
  }

  /**
   * Update authenticated user's profile with optional avatar image upload.
   */
  async updateProfile(
    userId: number,
    dto: UpdateProfileDto,
    file?: Express.Multer.File,
  ): Promise<UserProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    let avatarUrl = dto.avatar;
    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file, 'avatars');
      avatarUrl = uploadResult.url;
    }

    const updatedUser = await this.usersRepository.update(userId, {
      name: dto.name,
      phone: dto.phone,
      bio: dto.bio,
      ...(avatarUrl !== undefined && { avatar: avatarUrl }),
    });

    this.logger.log(`Profile updated for user: ${user.email}`);

    return new UserProfileResponseDto(updatedUser);
  }

  /**
   * Upload and update avatar for authenticated user.
   */
  async uploadAvatar(userId: number, file: Express.Multer.File): Promise<UserProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const uploadResult = await this.cloudinaryService.uploadImage(file, 'avatars');

    const updatedUser = await this.usersRepository.update(userId, {
      avatar: uploadResult.url,
    });

    this.logger.log(`Avatar updated for user: ${user.email}`);

    return new UserProfileResponseDto(updatedUser);
  }

  /**
   * Remove avatar for authenticated user.
   */
  async removeAvatar(userId: number): Promise<UserProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = await this.usersRepository.update(userId, {
      avatar: null,
    });

    this.logger.log(`Avatar removed for user: ${user.email}`);

    return new UserProfileResponseDto(updatedUser);
  }

  /**
   * Change authenticated user's password.
   */
  async changePassword(userId: number, dto: ChangePasswordDto): Promise<MessageResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await comparePasswords(dto.currentPassword, user.password);
    if (!isMatch) {
      throw new BadRequestException('Current password is incorrect');
    }

    const hashedPassword = await hashPassword(dto.newPassword);
    await this.usersRepository.update(userId, { password: hashedPassword });

    if (dto.revokeOtherSessions !== false) {
      await this.authService.logoutAll(userId);
    }

    this.logger.log(`Password changed successfully for user: ${user.email}`);

    return new MessageResponseDto('Password updated successfully');
  }

  /**
   * Deactivate own account.
   */
  async deactivateAccount(userId: number): Promise<MessageResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.usersRepository.update(userId, { isActive: false });
    await this.authService.logoutAll(userId);

    this.logger.log(`User account deactivated: ${user.email}`);

    return new MessageResponseDto('Account has been deactivated');
  }

  /**
   * Get public profile by user ID.
   */
  async getPublicProfile(userId: number): Promise<PublicProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user || !user.isActive) {
      throw new NotFoundException('User profile not found');
    }

    return new PublicProfileResponseDto({
      id: user.id,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
    });
  }

  /**
   * Admin: List users with pagination and search.
   */
  async findAllUsers(query: UserQueryDto): Promise<PaginatedUsersResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { users, total } = await this.usersRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      role: query.role,
    });

    return new PaginatedUsersResponseDto({
      data: users.map((u) => new UserProfileResponseDto(u)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  /**
   * Admin: Update user active status.
   */
  async updateUserStatus(
    userId: number,
    dto: UpdateUserStatusDto,
  ): Promise<UserProfileResponseDto> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updated = await this.usersRepository.update(userId, { isActive: dto.isActive });

    if (!dto.isActive) {
      await this.authService.logoutAll(userId);
    }

    this.logger.log(`User status updated for ${user.email}: isActive=${dto.isActive}`);

    return new UserProfileResponseDto(updated);
  }

  /**
   * Auth flow helpers
   */
  async findByEmail(email: string) {
    const normalizedEmail = email.toLowerCase().trim();
    return this.usersRepository.findByEmail(normalizedEmail);
  }

  /**
   * For JWT Strategy
   */
  async findById(id: number) {
    return this.usersRepository.findById(id);
  }
}
