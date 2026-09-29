import {
  Injectable,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { RegisterUserDto } from './dto/requests/register-user.dto';
import { UserRepository } from './users.repository.js';
import { hashPassword } from '../../common/utils/hash.util.js';
import { Role } from '../../common/enums/index.js';
import { RegisterUserResponseDto } from './dto/response/register-user-response.dto.js';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

    constructor(private readonly usersRepository: UserRepository) {}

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
        message: "User registered successfully. Please log in."
    })
  }

  /**
  * Auth flow helpers
  */

  async findByEmail(email: string){
      const normalizedEmail = email.toLowerCase().trim();
      return this.usersRepository.findByEmail(normalizedEmail);
  }

  /**
  * For JWT Strategy
  */

  async findById(id: number){
      return this.usersRepository.findById(id);
  }


}
