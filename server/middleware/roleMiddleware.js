/**
 * Role authorization guard middleware
 * Restricts route clearance strictly to specific role classifications
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user was injected previously by your protect middleware token evaluation
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message:
          "Forbidden Access: Your account group profile lacks permissions to perform this operation.",
      });
    }
    next();
  };
};

module.exports = { authorizeRoles };
