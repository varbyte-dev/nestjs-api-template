import { ApiProperty } from '@nestjs/swagger';

export class MessageResponse {
  @ApiProperty({
    description: 'Message',
    example: 'Operation completed successfully',
  })
  message: string;
}
