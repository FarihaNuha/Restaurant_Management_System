import env from '../config/env.js';

const logger = (req, res, next) => {
  if (env.nodeEnv !== 'development') {
    return next();
  }

  const start = Date.now();
  const { method, originalUrl } = req;

  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    const color = statusCode >= 500 ? '\x1b[31m' : statusCode >= 400 ? '\x1b[33m' : '\x1b[32m';

    console.log(
      `${color}[${new Date().toISOString()}] ${method} ${originalUrl} ${statusCode} ${duration}ms\x1b[0m`
    );
  });

  next();
};

export default logger;
