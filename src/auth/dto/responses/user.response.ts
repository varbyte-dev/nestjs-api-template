import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({
    description: 'User ID',
    example: 1,
  })
  user_id: number;
}
