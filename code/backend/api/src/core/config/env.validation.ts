import { plainToInstance } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  validateSync,
} from 'class-validator';
import { NodeEnvMode } from './constants.js';

class EnvironmentVariables {
  @IsEnum(NodeEnvMode)
  @IsOptional()
  NODE_ENV: NodeEnvMode = NodeEnvMode.DEVELOPMENT;

  @IsNumber()
  @IsOptional()
  PORT: number = 3000;

  @IsString()
  @IsOptional()
  API_PREFIX: string = 'api/v1';

  @IsString()
  @IsOptional()
  FRONTEND_URL: string = 'http://localhost:5173';

  @IsString()
  @IsOptional()
  CORS_ORIGIN?: string;

  @IsString()
  @IsOptional()
  CORS_ALLOWED_HEADERS?: string;

  @IsString()
  @IsNotEmpty({ message: 'DATABASE_URL is required in .env' })
  DATABASE_URL!: string;

  @IsString()
  @IsNotEmpty({ message: 'JWT_SECRET is required in .env' })
  JWT_SECRET!: string;

  @IsString()
  @IsOptional()
  JWT_ACCESS_EXPIRATION: string = '15m';

  @IsString()
  @IsNotEmpty({ message: 'JWT_REFRESH_SECRET is required in .env' })
  JWT_REFRESH_SECRET!: string;

  @IsString()
  @IsOptional()
  JWT_REFRESH_EXPIRATION: string = '7d';

  // Cloudinary Variables
  @IsString()
  @IsNotEmpty({ message: 'CLOUDINARY_CLOUD_NAME is required in .env' })
  CLOUDINARY_CLOUD_NAME!: string;

  @IsString()
  @IsNotEmpty({ message: 'CLOUDINARY_API_KEY is required in .env' })
  CLOUDINARY_API_KEY!: string;

  @IsString()
  @IsNotEmpty({ message: 'CLOUDINARY_API_SECRET is required in .env' })
  CLOUDINARY_API_SECRET!: string;

  @IsString()
  @IsOptional()
  CLOUDINARY_FOLDER: string = 'wayfarer';

  // Seeder Admin Credentials
  @IsEmail({}, { message: 'INITIAL_ADMIN_EMAIL must be a valid email address' })
  @IsOptional()
  INITIAL_ADMIN_EMAIL?: string;

  @IsString()
  @IsOptional()
  INITIAL_ADMIN_NAME?: string;

  @IsString()
  @IsOptional()
  INITIAL_ADMIN_PASSWORD?: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((err) => Object.values(err.constraints || {}).join(', '))
      .join('; ');
    throw new Error(`\n❌ [ENV VALIDATION ERROR]:\n${errorMessages}\n`);
  }

  return validatedConfig;
}
