import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from './entities/user.entity';
import { UserProfileResponse } from './dto/user-profile.response';
import { ErrorResponse } from '../common/dto/responses/error.response';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({
    summary: 'Perfil del usuario autenticado',
    description: 'Devuelve los datos del usuario asociado al token JWT',
  })
  @ApiResponse({
    status: 200,
    description: 'Datos del usuario',
    type: UserProfileResponse,
  })
  @ApiResponse({
    status: 401,
    description: 'No autenticado',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 404,
    description: 'Usuario no encontrado',
    type: ErrorResponse,
  })
  @ApiResponse({
    status: 429,
    description: 'Rate limit excedido',
    type: ErrorResponse,
  })
  async getMe(@CurrentUser() user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
