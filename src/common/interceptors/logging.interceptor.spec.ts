import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { of, throwError } from 'rxjs';
import { LoggingInterceptor } from './logging.interceptor';

describe('LoggingInterceptor', () => {
  let interceptor: LoggingInterceptor;
  let mockLogger: jest.Mocked<Logger>;

  beforeEach(() => {
    mockLogger = {
      log: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    } as any;

    interceptor = new LoggingInterceptor(mockLogger);
  });

  it('should be defined', () => {
    expect(interceptor).toBeDefined();
  });

  it('should log successful request', (done) => {
    const mockRequest = {
      method: 'GET',
      url: '/test',
      query: {},
      ip: '127.0.0.1',
      get: jest.fn().mockReturnValue('test-agent'),
      requestId: 'test-id',
      headers: {},
    };

    const mockResponse = {
      statusCode: 200,
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
        getResponse: () => mockResponse,
      }),
    } as ExecutionContext;

    const mockCallHandler = {
      handle: () => of({ data: 'test' }),
    } as CallHandler;

    interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
      next: () => {
        expect(mockLogger.log).toHaveBeenCalled();
        const logCall = mockLogger.log.mock.calls[0];
        expect(logCall[0]).toBe('Request completed');
        const logData = JSON.parse(logCall[1]);
        expect(logData.method).toBe('GET');
        expect(logData.path).toBe('/test');
        expect(logData.status).toBe(200);
        done();
      },
    });
  });

  it('should log warning for 4xx errors', (done) => {
    const mockRequest = {
      method: 'POST',
      url: '/test',
      query: {},
      ip: '127.0.0.1',
      get: jest.fn().mockReturnValue('test-agent'),
      requestId: 'test-id',
      headers: {},
    };

    const mockResponse = {
      statusCode: 400,
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
        getResponse: () => mockResponse,
      }),
    } as ExecutionContext;

    const mockCallHandler = {
      handle: () => of({ error: 'bad request' }),
    } as CallHandler;

    interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
      next: () => {
        expect(mockLogger.warn).toHaveBeenCalled();
        const logCall = mockLogger.warn.mock.calls[0];
        expect(logCall[0]).toBe('Request warning');
        const logData = JSON.parse(logCall[1]);
        expect(logData.status).toBe(400);
        done();
      },
    });
  });

  it('should log error for failed request', (done) => {
    const mockRequest = {
      method: 'GET',
      url: '/test',
      query: {},
      ip: '127.0.0.1',
      get: jest.fn().mockReturnValue('test-agent'),
      requestId: 'test-id',
      headers: {},
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
        getResponse: () => ({ statusCode: 500 }),
      }),
    } as ExecutionContext;

    const error = new Error('Test error');
    const mockCallHandler = {
      handle: () => throwError(() => error),
    } as CallHandler;

    interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
      error: () => {
        expect(mockLogger.error).toHaveBeenCalled();
        const logCall = mockLogger.error.mock.calls[0];
        expect(logCall[0]).toBe('Request error');
        const logData = JSON.parse(logCall[1]);
        expect(logData.error).toBe('Test error');
        done();
      },
    });
  });
});
