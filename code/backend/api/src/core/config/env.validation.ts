import { plainToInstance } from 'class-transformer';
import {IsEnum, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, validateSync} from 'class-validator';
import { NodeEnvMode } from "./constants";

class EnvironmentVariables {
   @IsEnum(NodeEnvMode)
   @IsOptional()
   NODE_ENV: NodeEnvMode = NodeEnvMode.DEVELOPMENT;

   @IsNumber()
   @IsOptional()
   PORT: number = 5000;

   @IsString()
   @IsOptional()
   API_PREFIX: string = 'api/v1';

   @IsString()
   @IsOptional()
   FRONTEND_URL: string = 'http://localhost:5173';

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
