import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RegisterDto } from './register.dto';
import { LoginDto } from './login.dto';
import { RefreshTokenDto } from './refresh-token.dto';
import { LogoutDto } from './logout.dto';

describe('Auth DTOs', () => {
  describe('RegisterDto', () => {
    it('should validate valid data', async () => {
      const dto = plainToInstance(RegisterDto, {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with invalid email', async () => {
      const dto = plainToInstance(RegisterDto, {
        name: 'John Doe',
        email: 'invalid-email',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('email');
    });

    it('should fail with short name', async () => {
      const dto = plainToInstance(RegisterDto, {
        name: 'J',
        email: 'john@example.com',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('name');
    });

    it('should fail with short password', async () => {
      const dto = plainToInstance(RegisterDto, {
        name: 'John Doe',
        email: 'john@example.com',
        password: '12345',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('password');
    });

    it('should fail with empty name', async () => {
      const dto = plainToInstance(RegisterDto, {
        name: '',
        email: 'john@example.com',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.some((e) => e.property === 'name')).toBe(true);
    });

    it('should fail with missing fields', async () => {
      const dto = plainToInstance(RegisterDto, {});

      const errors = await validate(dto);
      expect(errors).toHaveLength(3);
    });
  });

  describe('LoginDto', () => {
    it('should validate valid data', async () => {
      const dto = plainToInstance(LoginDto, {
        email: 'john@example.com',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with invalid email', async () => {
      const dto = plainToInstance(LoginDto, {
        email: 'invalid-email',
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('email');
    });

    it('should fail with missing password', async () => {
      const dto = plainToInstance(LoginDto, {
        email: 'john@example.com',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('password');
    });

    it('should fail with missing email', async () => {
      const dto = plainToInstance(LoginDto, {
        password: 'securePassword123',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('email');
    });
  });

  describe('RefreshTokenDto', () => {
    it('should validate valid data', async () => {
      const dto = plainToInstance(RefreshTokenDto, {
        refreshToken: 'valid-refresh-token',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with empty token', async () => {
      const dto = plainToInstance(RefreshTokenDto, {
        refreshToken: '',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('refreshToken');
    });

    it('should fail with missing token', async () => {
      const dto = plainToInstance(RefreshTokenDto, {});

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('refreshToken');
    });
  });

  describe('LogoutDto', () => {
    it('should validate valid data', async () => {
      const dto = plainToInstance(LogoutDto, {
        refreshToken: 'valid-refresh-token',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with empty token', async () => {
      const dto = plainToInstance(LogoutDto, {
        refreshToken: '',
      });

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('refreshToken');
    });

    it('should fail with missing token', async () => {
      const dto = plainToInstance(LogoutDto, {});

      const errors = await validate(dto);
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('refreshToken');
    });
  });
});
