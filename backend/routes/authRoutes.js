const express = require("express");
const User = require("../models/User");
const Order = require("../models/Order");
const { signToken, protect } = require("../middleware/auth");

const router = express.Router();

async function getUserRecentOrders(user) {
  const orders = await Order.find({
    $or: [{ user: user._id }, { email: user.email }]
  })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();

  return orders.map((ord) => ({
    id: ord.id,
    date: ord.date,
    items: ord.items
      .map((it) => `${it.name}${it.size ? ` (Size: ${it.size})` : ""}${it.qty > 1 ? ` x${it.qty}` : ""}`)
      .join(", "),
    total: `₹${Number(ord.total || 0).toLocaleString("en-IN")}`,
    rawTotal: ord.total,
    status: ord.status === "Shipped" ? `In Transit (${ord.awb || "BlueDart Express"})` : ord.status,
    rawStatus: ord.status,
    awb: ord.awb
  }));
}

function formatUserResponse(user, recentOrders = []) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone || "+91 86195 91338",
    role: user.role,
    memberTier: user.memberTier || (user.role === "admin" ? "STORE ADMIN" : "ARCHIVE MEMBER"),
    joinedDate: user.joinedDate || "November 2026",
    recentOrders
  };
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Full name is required." });
    }
    if (!email || !email.includes("@")) {
      return res.status(400).json({ success: false, message: "Valid email address is required." });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters long." });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(409).json({ success: false, message: "An account with this email already exists." });
    }

    const formattedPhone =
      phone && phone.trim()
        ? phone.trim().startsWith("+91")
          ? phone.trim()
          : `+91 ${phone.trim()}`
        : "";

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      phone: formattedPhone,
      password,
      role: "customer",
      memberTier: "ARCHIVE MEMBER"
    });

    const token = signToken(user);
    const recentOrders = await getUserRecentOrders(user);

    return res.status(201).json({
      success: true,
      token,
      user: formatUserResponse(user, recentOrders)
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ success: false, message: "Failed to register user." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    const token = signToken(user);
    const recentOrders = await getUserRecentOrders(user);

    return res.json({
      success: true,
      token,
      user: formatUserResponse(user, recentOrders)
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Failed to sign in." });
  }
});

// GET /api/auth/me
router.get("/me", protect, async (req, res) => {
  try {
    const recentOrders = await getUserRecentOrders(req.user);
    return res.json({
      success: true,
      user: formatUserResponse(req.user, recentOrders)
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    return res.status(500).json({ success: false, message: "Failed to load profile." });
  }
});

// PUT /api/auth/profile
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, phone } = req.body;
    const updates = {};
    if (name && name.trim()) updates.name = name.trim();
    if (typeof phone === "string") updates.phone = phone.trim();

    const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).lean();
    const recentOrders = await getUserRecentOrders(updated);

    return res.json({
      success: true,
      user: formatUserResponse(updated, recentOrders)
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update profile." });
  }
});

module.exports = router;
