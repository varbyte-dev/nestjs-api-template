import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from './app.module';
import { ConfigModule } from '@nestjs/config';

describe('AppModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: ['.env.example'],
          load: [
            () => ({
              app: {
                port: 3000,
                env: 'test',
                corsOrigins: '*',
                logLevel: 'info',
                swaggerEnabled: false,
                rateLimitEnabled: false,
                rateLimitTtl: 60000,
                rateLimitLimit: 100,
              },
              database: {
                database: ':memory:',
                synchronize: true,
                logging: false,
                migrationsRun: false,
              },
              jwt: {
                secret: 'test-secret-key-at-least-32-characters-long',
                accessExpiresIn: '15m',
                refreshExpiresIn: '7d',
              },
            }),
          ],
        }),
        AppModule,
      ],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should have AppModule defined', () => {
    const appModule = module.get(AppModule);
    expect(appModule).toBeDefined();
  });
});
