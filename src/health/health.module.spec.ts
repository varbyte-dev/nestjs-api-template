import { Test, TestingModule } from '@nestjs/testing';
import { HealthModule } from './health.module';

describe('HealthModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [HealthModule],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should have HealthModule defined', () => {
    const healthModule = module.get(HealthModule);
    expect(healthModule).toBeDefined();
  });
});
