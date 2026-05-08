import { Test, TestingModule } from '@nestjs/testing';
import { LoggerModule } from './logger.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

describe('LoggerModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [
            () => ({
              app: {
                logLevel: 'info',
                env: 'test',
              },
            }),
          ],
        }),
        LoggerModule,
      ],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should have LoggerModule defined', () => {
    const loggerModule = module.get(LoggerModule);
    expect(loggerModule).toBeDefined();
  });

  it('should have ConfigService available', () => {
    const configService = module.get(ConfigService);
    expect(configService).toBeDefined();
  });
});
