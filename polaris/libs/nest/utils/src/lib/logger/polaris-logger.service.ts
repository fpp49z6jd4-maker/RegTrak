// @polaris/generated — edit with caution
import { Injectable, LoggerService, Scope } from '@nestjs/common';

export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
  VERBOSE = 'verbose',
}

export interface LogContext {
  requestId?: string;
  userId?: string;
  [key: string]: unknown;
}

@Injectable({ scope: Scope.TRANSIENT })
export class PolarisLogger implements LoggerService {
  private _context?: string;

  setContext(context: string): void {
    this._context = context;
  }

  log(message: string, context?: string | LogContext): void {
    this._write(LogLevel.INFO, message, context);
  }

  error(message: string, trace?: string, context?: string | LogContext): void {
    this._write(LogLevel.ERROR, message, context, trace);
  }

  warn(message: string, context?: string | LogContext): void {
    this._write(LogLevel.WARN, message, context);
  }

  debug(message: string, context?: string | LogContext): void {
    this._write(LogLevel.DEBUG, message, context);
  }

  verbose(message: string, context?: string | LogContext): void {
    this._write(LogLevel.VERBOSE, message, context);
  }

  private _write(
    level: LogLevel,
    message: string,
    context?: string | LogContext,
    trace?: string,
  ): void {
    const timestamp = new Date().toISOString();
    const ctx = typeof context === 'string' ? context : (this._context ?? 'Application');

    const entry = JSON.stringify({
      timestamp,
      level,
      context: ctx,
      message,
      ...(typeof context === 'object' && context !== null ? { meta: context } : {}),
      ...(trace ? { trace } : {}),
    });

    if (level === LogLevel.ERROR) {
      process.stderr.write(entry + '\n');
    } else {
      process.stdout.write(entry + '\n');
    }
  }
}
