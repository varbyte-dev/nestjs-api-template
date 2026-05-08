import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class ErrorDetail {
  @ApiProperty({ description: 'Error code', example: 'BAD_REQUEST' })
  code: string;

  @ApiProperty({ description: 'Error message', example: 'Invalid input data' })
  message: string;

  @ApiPropertyOptional({ description: 'Additional error details' })
  details?: any;
}

export class ErrorResponse {
  @ApiProperty({ description: 'Success flag', example: false })
  success: boolean;

  @ApiProperty({ description: 'Error details', type: ErrorDetail })
  error: ErrorDetail;

  @ApiPropertyOptional({ description: 'Request ID for tracking', example: '550e8400-e29b-41d4-a716-446655440000' })
  request_id?: string;
}
