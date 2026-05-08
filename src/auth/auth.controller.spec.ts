import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { LogoutDto } from './dto/logout.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockUser = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashedpassword',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockTokenPair = {
    access_token: 'mockaccesstoken',
    refresh_token: 'mockrefreshtoken',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: jest.fn().mockResolvedValue(mockUser),
            login: jest.fn().mockResolvedValue(mockTokenPair),
            refreshTokens: jest.fn().mockResolvedValue(mockTokenPair),
            logout: jest.fn().mockResolvedValue(undefined),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  describe('register', () => {
    const registerDto: RegisterDto = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'securePassword123',
    };

    it('should register a new user and return user_id', async () => {
      const result = await controller.register(registerDto);

      expect(result).toEqual({ user_id: 1 });
      expect(authService.register).toHaveBeenCalledWith(registerDto);
    });
  });

  describe('login', () => {
    const loginDto: LoginDto = {
      email: 'john@example.com',
      password: 'securePassword123',
    };

    it('should login user and return tokens', async () => {
      const result = await controller.login(loginDto);

      expect(result).toEqual(mockTokenPair);
      expect(authService.login).toHaveBeenCalledWith(loginDto);
    });
  });

  describe('refresh', () => {
    const refreshTokenDto: RefreshTokenDto = {
      refreshToken: 'validrefreshtoken',
    };

    it('should refresh tokens', async () => {
      const result = await controller.refresh(refreshTokenDto);

      expect(result).toEqual(mockTokenPair);
      expect(authService.refreshTokens).toHaveBeenCalledWith(refreshTokenDto);
    });
  });

  describe('logout', () => {
    const logoutDto: LogoutDto = {
      refreshToken: 'validrefreshtoken',
    };

    it('should logout user', async () => {
      const result = await controller.logout(logoutDto);

      expect(result).toEqual({ message: 'logged out' });
      expect(authService.logout).toHaveBeenCalledWith(logoutDto);
    });
  });
});
