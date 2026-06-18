const logger = require("../utils/logger"); // Import the logging mechanism

exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, role } = req.body;
    // ... (existing validation/saving code) ...

    // SUCCESS STRATEGY: Log user registration events
    logger.info({
      message: "User registered successfully",
      email,
      role,
      component: "auth-service",
    });

    res.status(201).json({ success: true, message: "Account created." });
  } catch (error) {
    next(error);
  }
};

exports.loginUser = async (req, res, next) => {
  const { email } = req.body;
  try {
    // ... (user lookup code) ...
    if (!user || !(await bcrypt.compare(password, user.password))) {
      // FAILURE STRATEGY: Audit invalid login attempts
      logger.warn({
        message: "Failed authentication attempt",
        email,
        status: "unauthorized",
      });
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    // SUCCESS STRATEGY: Track valid authentication handshakes
    logger.info({
      message: "User logged in successfully",
      email,
      userId: user._id,
      role: user.role,
    });
    // ... (send JWT token response) ...
  } catch (error) {
    next(error);
  }
};
