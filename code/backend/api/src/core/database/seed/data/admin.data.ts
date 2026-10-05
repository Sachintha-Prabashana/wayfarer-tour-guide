export interface SeedAdminUser {
  email: string;
  name: string;
  password: string;
  role: string;
  phone?: string;
  isEmailVerified: boolean;
  isActive: boolean;
}

export const adminData: SeedAdminUser[] = [
  {
    email: process.env.INITIAL_ADMIN_EMAIL || 'admin@wayfarer.com',
    name: process.env.INITIAL_ADMIN_NAME || 'Super Admin',
    password: process.env.INITIAL_ADMIN_PASSWORD || 'Admin@123456',
    role: 'ADMIN',
    phone: '+94770000000',
    isEmailVerified: true,
    isActive: true,
  },
];
