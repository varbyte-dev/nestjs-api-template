import { ApiProperty } from '@nestjs/swagger';

export class UserProfileResponse {
  @ApiProperty({
    description: 'User ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'User full name',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'User email address',
    example: 'john@example.com',
  })
  email: string;
}
