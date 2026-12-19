// utils/logger.ts
import winston from 'winston';
import path from 'path';

const logFormat = winston.format.printf((info) => {
  const timestamp = typeof info.timestamp === 'string' ? info.timestamp : '';
  const level = typeof info.level === 'string' ? info.level : '';
  const message = typeof info.message === 'string' ? info.message : '';
  const workerIndex = typeof info.workerIndex === 'number' ? info.workerIndex : undefined;
  const workerTag = workerIndex !== undefined ? `[Worker-${workerIndex}] ` : ''; //When Playwright runs tests in parallel, multiple workers run at the same time. If a workerIndex is passed, it prefixes [Worker-0], [Worker-1], etc., so we can tell which worker produced which log.
  return `[${timestamp}] ${workerTag}${level.toUpperCase()}: ${message}`; //Final output example: [2026-12-13 08:30:12] [Worker-0] INFO: Opening store homepage
});

export const createLogger = (workerIndex?: number) => {
  return winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    defaultMeta: { workerIndex },
    format: winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      logFormat
    ),
    transports: [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.timestamp({ format: 'HH:mm:ss' }),
          logFormat
        ),
      }),
      new winston.transports.File({
        filename: path.join('logs', 'test-run.log'),
        options: { flags: 'w' }, // Overwrites log file on each new test run
      }),
      new winston.transports.File({
        filename: path.join('logs', 'errors.log'),
        level: 'error',
      }),
    ],
  });
};

// Default global logger for setup/teardown or standalone helpers
export const logger = createLogger();
