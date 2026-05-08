import { RequestIdMiddleware, RequestWithId } from './request-id.middleware';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

jest.mock('uuid', () => ({
  v4: jest.fn().mockReturnValue('mock-uuid-1234'),
}));

describe('RequestIdMiddleware', () => {
  let middleware: RequestIdMiddleware;
  let mockRequest: Partial<RequestWithId>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    middleware = new RequestIdMiddleware();
    mockRequest = {
      headers: {},
    };
    mockResponse = {
      setHeader: jest.fn(),
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(middleware).toBeDefined();
  });

  it('should generate new UUID when no request ID in headers', () => {
    middleware.use(
      mockRequest as RequestWithId,
      mockResponse as Response,
      mockNext,
    );

    expect(mockRequest.requestId).toBe('mock-uuid-1234');
    expect(mockResponse.setHeader).toHaveBeenCalledWith('X-Request-Id', 'mock-uuid-1234');
    expect(mockNext).toHaveBeenCalled();
    expect(uuidv4).toHaveBeenCalled();
  });

  it('should use existing request ID from headers', () => {
    mockRequest.headers = {
      'x-request-id': 'existing-request-id',
    };

    middleware.use(
      mockRequest as RequestWithId,
      mockResponse as Response,
      mockNext,
    );

    expect(mockRequest.requestId).toBe('existing-request-id');
    expect(mockResponse.setHeader).toHaveBeenCalledWith('X-Request-Id', 'existing-request-id');
    expect(mockNext).toHaveBeenCalled();
    expect(uuidv4).not.toHaveBeenCalled();
  });

  it('should set header on response', () => {
    middleware.use(
      mockRequest as RequestWithId,
      mockResponse as Response,
      mockNext,
    );

    expect(mockResponse.setHeader).toHaveBeenCalledTimes(1);
    expect(mockResponse.setHeader).toHaveBeenCalledWith('X-Request-Id', expect.any(String));
  });

  it('should call next function', () => {
    middleware.use(
      mockRequest as RequestWithId,
      mockResponse as Response,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledTimes(1);
    expect(mockNext).toHaveBeenCalledWith();
  });
});
