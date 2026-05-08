import { registerAs } from '@nestjs/config';
import * as path from 'path';

export default registerAs('database', () => ({
  type: 'sqlite',
  database: process.env.DB_PATH || path.join(__dirname, '../../data.db'),
  synchronize: process.env.APP_ENV !== 'production',
  logging: process.env.APP_ENV === 'development',
  entities: [path.join(__dirname, '../**/*.entity{.ts,.js}')],
  migrations: [path.join(__dirname, '../migrations/*{.ts,.js}')],
  migrationsRun: true,
}));
