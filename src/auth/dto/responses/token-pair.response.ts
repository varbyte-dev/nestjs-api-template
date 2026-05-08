import { ApiProperty } from '@nestjs/swagger';

export class TokenPairResponse {
  @ApiProperty({
    description: 'JWT access token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  access_token: string;

  @ApiProperty({
    description: 'Refresh token',
    example: 'a1b2c3d4e5f6...',
  })
  refresh_token: string;
}
