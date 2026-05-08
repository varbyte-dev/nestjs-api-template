import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @Public()
  @Get()
  @ApiOperation({
    summary: 'Health check',
    description: 'Devuelve el estado del servidor y el entorno de ejecución',
  })
  @ApiResponse({
    status: 200,
    description: 'Servidor operativo',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            env: { type: 'string', example: 'development' },
          },
        },
      },
    },
  })
  check() {
    return {
      status: 'ok',
      env: this.configService.get('app.env'),
    };
  }
}
