import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entity';

@Entity('refresh_tokens')
export class RefreshToken {
  @ApiProperty({ description: 'Token unique identifier', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'User ID associated with this token', example: 1 })
  @Column({ name: 'user_id', nullable: false })
  userId: number;

  @ApiProperty({ description: 'Refresh token string', example: 'abc123...' })
  @Column({ unique: true, nullable: false })
  token: string;

  @ApiProperty({ description: 'Token expiration date' })
  @Column({ name: 'expires_at', nullable: false })
  expiresAt: Date;

  @ApiProperty({ description: 'Whether the token has been revoked', example: false })
  @Column({ default: false })
  revoked: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User, user => user.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
