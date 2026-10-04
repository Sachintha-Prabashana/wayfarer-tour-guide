import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { UsersService } from './users.service.js';
import { Public, CurrentUser, Roles } from '../../common/decorators/index.js';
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

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: RegisterUserDto): Promise<RegisterUserResponseDto> {
    return this.usersService.register(dto);
  }

  @Get('me')
  async getMyProfile(@CurrentUser('id') userId: number): Promise<UserProfileResponseDto> {
    return this.usersService.getProfile(userId);
  }

  @Patch('me')
  @UseInterceptors(FileInterceptor('avatar'))
  async updateMyProfile(
    @CurrentUser('id') userId: number,
    @Body() dto: UpdateProfileDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<UserProfileResponseDto> {
    return this.usersService.updateProfile(userId, dto, file);
  }

  @Post('me/avatar')
  @UseInterceptors(FileInterceptor('avatar'))
  @HttpCode(HttpStatus.OK)
  async uploadMyAvatar(
    @CurrentUser('id') userId: number,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UserProfileResponseDto> {
    return this.usersService.uploadAvatar(userId, file);
  }

  @Delete('me/avatar')
  @HttpCode(HttpStatus.OK)
  async removeMyAvatar(@CurrentUser('id') userId: number): Promise<UserProfileResponseDto> {
    return this.usersService.removeAvatar(userId);
  }

  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(
    @CurrentUser('id') userId: number,
    @Body() dto: ChangePasswordDto,
  ): Promise<MessageResponseDto> {
    return this.usersService.changePassword(userId, dto);
  }

  @Delete('me')
  @HttpCode(HttpStatus.OK)
  async deactivateAccount(@CurrentUser('id') userId: number): Promise<MessageResponseDto> {
    return this.usersService.deactivateAccount(userId);
  }

  @Roles('ADMIN')
  @Get()
  async getAllUsers(@Query() query: UserQueryDto): Promise<PaginatedUsersResponseDto> {
    return this.usersService.findAllUsers(query);
  }

  @Roles('ADMIN')
  @Patch(':id/status')
  async updateUserStatus(
    @Param('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateUserStatusDto,
  ): Promise<UserProfileResponseDto> {
    return this.usersService.updateUserStatus(userId, dto);
  }

  @Public()
  @Get(':id')
  async getPublicProfile(
    @Param('id', ParseIntPipe) userId: number,
  ): Promise<PublicProfileResponseDto> {
    return this.usersService.getPublicProfile(userId);
  }
}
