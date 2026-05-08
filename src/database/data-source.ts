import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity';
import { RefreshToken } from './auth/entities/refresh-token.entity';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: process.env.DB_PATH || './data.db',
  synchronize: process.env.APP_ENV !== 'production',
  logging: process.env.APP_ENV === 'development',
  entities: [User, RefreshToken],
  migrations: ['./src/migrations/*.ts'],
  migrationsRun: true,
});
