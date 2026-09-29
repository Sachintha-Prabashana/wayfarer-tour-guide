import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/**
 * Decorator to require specific roles for a route handler.
 * Example: @Roles('ADMIN', 'GUIDE')
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
