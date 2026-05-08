import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'change-me-in-production',
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRY || '15m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRY || '7d',
}));
