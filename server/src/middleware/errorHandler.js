import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';

const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal server error';

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((e) => e.message);
      error = ApiError.badRequest('Validation failed', errors);
    } else if (error.code === 11000) {
      const field = Object.keys(error.keyValue).join(', ');
      error = ApiError.conflict(`Duplicate value for: ${field}`);
    } else if (error.name === 'CastError') {
      error = ApiError.badRequest(`Invalid ${error.path}: ${error.value}`);
    } else if (error.name === 'JsonWebTokenError') {
      error = ApiError.unauthorized('Invalid token');
    } else if (error.name === 'TokenExpiredError') {
      error = ApiError.unauthorized('Token expired');
    } else {
      error = new ApiError(statusCode, message);
    }
  }

  const response = {
    success: false,
    message: error.message || 'Internal server error',
    ...(error.errors.length && { errors: error.errors }),
    ...(env.nodeEnv === 'development' && { stack: error.stack }),
  };

  if (env.nodeEnv === 'development') {
    console.error('Error:', {
      message: error.message,
      stack: error.stack,
      statusCode: error.statusCode,
    });
  }

  res.status(error.statusCode || 500).json(response);
};

export default errorHandler;
