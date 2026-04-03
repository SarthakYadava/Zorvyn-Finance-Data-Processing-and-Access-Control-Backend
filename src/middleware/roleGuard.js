const ApiError = require('../utils/ApiError');

// factory function so I can do roleGuard('admin') or roleGuard('admin', 'analyst')
// on any route without repeating the same if-check everywhere
function roleGuard(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'Insufficient permissions'));
    }
    next();
  };
}

module.exports = roleGuard;
