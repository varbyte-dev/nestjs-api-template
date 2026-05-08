import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext } from '@nestjs/common';
import { CurrentUser } from './current-user.decorator';

describe('CurrentUser decorator', () => {
  it('should return user from request', () => {
    const mockUser = {
      id: 1,
      email: 'john@example.com',
    };

    const mockContext = {
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue({
          user: mockUser,
        }),
      }),
    } as unknown as ExecutionContext;

    const factory = CurrentUser as any;
    const result = factory(undefined, mockContext);

    expect(result).toEqual(mockUser);
  });

  it('should return undefined when no user in request', () => {
    const mockContext = {
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue({}),
      }),
    } as unknown as ExecutionContext;

    const factory = CurrentUser as any;
    const result = factory(undefined, mockContext);

    expect(result).toBeUndefined();
  });
});
