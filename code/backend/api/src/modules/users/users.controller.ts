import {
    Controller,
    Post,
    Body,
    HttpCode, HttpStatus,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import {RegisterUserDto} from "./dto/requests/register-user.dto";
import {RegisterUserResponseDto} from "./dto/response/register-user-response.dto";
import {Public} from "../../common/decorators";

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: RegisterUserDto): Promise<RegisterUserResponseDto> {
      return this.usersService.register(dto);
  }
}
