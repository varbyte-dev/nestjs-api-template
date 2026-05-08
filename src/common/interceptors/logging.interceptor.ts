import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoggerService } from '@nestjs/common';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const ip = request.ip;
    const userAgent = request.get('user-agent') || '';
    const requestId = request.requestId || request.headers['x-request-id'];
    const now = Date.now();

    return next.handle().pipe(
      tap({
        next: (data) => {
          const response = context.switchToHttp().getResponse();
          const statusCode = response.statusCode;
          const latency = Date.now() - now;

          const logData = {
            status: statusCode,
            method,
            path: url,
            query: request.query,
            ip,
            latency: `${latency}ms`,
            user_agent: userAgent,
            request_id: requestId,
          };

          if (statusCode >= 500) {
            this.logger.error('Request failed', JSON.stringify(logData));
          } else if (statusCode >= 400) {
            this.logger.warn('Request warning', JSON.stringify(logData));
          } else {
            this.logger.log('Request completed', JSON.stringify(logData));
          }
        },
        error: (error) => {
          const response = context.switchToHttp().getResponse();
          const statusCode = error.status || 500;
          const latency = Date.now() - now;

          const logData = {
            status: statusCode,
            method,
            path: url,
            query: request.query,
            ip,
            latency: `${latency}ms`,
            user_agent: userAgent,
            request_id: requestId,
            error: error.message,
          };

          this.logger.error('Request error', JSON.stringify(logData));
        },
      }),
    );
  }
}
