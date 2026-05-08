import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.APP_PORT, 10) || 3000,
  env: process.env.APP_ENV || 'development',
  corsOrigins: process.env.CORS_ORIGINS || '*',
  logLevel: process.env.LOG_LEVEL || 'info',
  swaggerEnabled: process.env.SWAGGER_ENABLED !== 'false',
  rateLimitEnabled: process.env.RATE_LIMIT_ENABLED !== 'false',
  rateLimitTtl: parseInt(process.env.THROTTLE_TTL, 10) || 60000,
  rateLimitLimit: parseInt(process.env.THROTTLE_LIMIT, 10) || 100,
  tls: {
    enabled: process.env.TLS_ENABLED === 'true',
    certFile: process.env.TLS_CERT_FILE || '',
    keyFile: process.env.TLS_KEY_FILE || '',
  },
}));
