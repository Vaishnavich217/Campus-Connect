const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  // FAILURE STRATEGY: Categorize and audit database rejections
  if (err.name === "ValidationError" || err.code === 11000) {
    statusCode = 400;
    logger.warn({
      message: "Database constraint violation encountered",
      url: req.originalUrl,
      error: err.message,
    });
  } else {
    // FAILURE STRATEGY: Record deep system runtime API crashes with detailed code stack traces
    logger.error({
      message: "Internal API system error intercepted",
      url: req.originalUrl,
      error: err.message,
      stack: err.stack,
    });
  }

  res.status(statusCode).json({ success: false, status: statusCode, message });
};
module.exports = errorHandler;
