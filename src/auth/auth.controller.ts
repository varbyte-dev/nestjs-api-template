import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { LogoutDto } from './dto/logout.dto';
import { TokenPairResponse } from './dto/responses/token-pair.response';
import { UserResponse } from './dto/responses/user.response';
import { MessageResponse } from '../common/dto/responses/message.response';
import { ErrorResponse } from '../common/dto/responses/error.response';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({
    summary: 'Registrar usuario',
    description: 'Crea una nueva cuenta de usuario con nombre, email y contraseña',
  })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado exitosamente',
    type: UserResponse,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos inválidos',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 409,
    description: 'Email ya registrado',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 429,
    description: 'Rate limit excedido',
    type: ErrorResponse,
  })
  async register(@Body() registerDto: RegisterDto) {
    const user = await this.authService.register(registerDto);
    return {
      user_id: user.id,
    };
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Iniciar sesión',
    description: 'Autentica al usuario y devuelve un par de tokens JWT (access + refresh)',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Tokens generados exitosamente',
    type: TokenPairResponse,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos inválidos',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciales incorrectas',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 429,
    description: 'Rate limit excedido',
    type: ErrorResponse,
  })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Renovar tokens',
    description: 'Rota el refresh token y devuelve un nuevo par de tokens JWT',
  })
  @ApiBody({ type: RefreshTokenDto })
  @ApiResponse({
    status: 200,
    description: 'Tokens renovados exitosamente',
    type: TokenPairResponse,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos inválidos',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 401,
    description: 'Token inválido o expirado',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 429,
    description: 'Rate limit excedido',
    type: ErrorResponse,
  })
  async refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }

  @Public()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Cerrar sesión',
    description: 'Revoca el refresh token para invalidar la sesión',
  })
  @ApiBody({ type: LogoutDto })
  @ApiResponse({
    status: 200,
    description: 'Sesión cerrada exitosamente',
    type: MessageResponse,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos inválidos',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 500,
    description: 'Error interno',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 429,
    description: 'Rate limit excedido',
    type: ErrorResponse,
  })
  async logout(@Body() logoutDto: LogoutDto) {
    await this.authService.logout(logoutDto);
    return {
      message: 'logged out',
    };
  }
}
