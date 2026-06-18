const logger = require("../utils/logger");

const protect = async (req, res, next) => {
  // ... (token parsing extraction code) ...
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    // FAILURE STRATEGY: Audit explicit token validation breaches
    logger.warn({
      message:
        "Unauthorized route access blocked: Tampered or expired token signature",
      path: req.originalUrl,
      ip: req.ip,
    });
    return res.status(401).json({ success: false, message: "Access denied." });
  }
};
