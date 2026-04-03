const ApiError = require('../utils/ApiError');

function errorHandler(err, req, res, next) {
  // unique constraint — e.g. duplicate email
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, message: 'Resource already exists' });
  }

  // record not found at DB level
  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Resource not found' });
  }

  // errors I threw myself with a specific status code
  if (err instanceof ApiError && err.isOperational) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }

  // anything unexpected — log it but don't leak the stack trace to the client
  console.error(err);
  return res.status(500).json({ success: false, message: 'Internal server error' });
}

module.exports = errorHandler;
