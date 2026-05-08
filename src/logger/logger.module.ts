import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';

@Module({
  imports: [
    WinstonModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const logLevel = configService.get<string>('app.logLevel', 'info');
        const env = configService.get<string>('app.env', 'development');

        return {
          transports: [
            new winston.transports.Console({
              level: logLevel,
              format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.ms(),
                winston.format.json(),
                winston.format.prettyPrint({
                  depth: 2,
                  colorize: env === 'development',
                }),
              ),
            }),
          ],
        };
      },
    }),
  ],
})
export class LoggerModule {}
