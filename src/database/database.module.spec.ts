import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseModule } from './database.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

describe('DatabaseModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [
            () => ({
              database: {
                database: ':memory:',
                synchronize: true,
                logging: false,
                migrationsRun: false,
              },
            }),
          ],
        }),
        DatabaseModule,
      ],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should have DatabaseModule defined', () => {
    const databaseModule = module.get(DatabaseModule);
    expect(databaseModule).toBeDefined();
  });

  it('should have ConfigService available', () => {
    const configService = module.get(ConfigService);
    expect(configService).toBeDefined();
    expect(configService.get('database.database')).toBe(':memory:');
  });
});
