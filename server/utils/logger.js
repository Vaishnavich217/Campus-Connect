const winston = require("winston");
const path = require("path");

/**
 * TODO 6: Central Logging Infrastructure Setup
 * Automatically formats and writes application transactions out to file systems
 */
const logger = winston.createLogger({
  level: "info", // Lowest log level threshold captured
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.errors({ stack: true }), // Automatically extracts crash stack traces
    winston.format.json(), // Stores logs in queryable JSON formatting
  ),
  defaultService: { system: "campusconnect-core" },
  transports: [
    // 1. Capture critical operational faults and store separately
    new winston.transports.File({
      filename: path.join(__dirname, "../logs/error.log"),
      level: "error",
    }),
    // 2. Capture a complete system audit ledger tracking everything
    new winston.transports.File({
      filename: path.join(__dirname, "../logs/combined.log"),
    }),
  ],
});

// If running locally in development mode, mirror the outputs straight to the standard console view
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
  );
}

module.exports = logger;
