const jwt = require("jsonwebtoken");
const User = require("../models/User");

const getJwtSecret = () => process.env.JWT_SECRET || "vmind_fashion_super_secret_key_2026";

function signToken(user, expiresIn) {
  return jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    },
    getJwtSecret(),
    { expiresIn: expiresIn || process.env.JWT_EXPIRES_IN || "7d" }
  );
}

async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;

    if (!token) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.userId).lean();

    if (!user) {
      return res.status(401).json({ success: false, message: "User session no longer exists" });
    }

    req.user = user;
    req.tokenPayload = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired session token" });
  }
}

async function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    if (token) {
      const decoded = jwt.verify(token, getJwtSecret());
      const user = await User.findById(decoded.userId).lean();
      if (user) {
        req.user = user;
        req.tokenPayload = decoded;
      }
    }
  } catch (err) {
    // Ignore invalid optional token for guest actions
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin privileges required for this action"
    });
  }
  next();
}

module.exports = {
  signToken,
  protect,
  optionalAuth,
  requireAdmin
};
