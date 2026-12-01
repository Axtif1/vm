const express = require("express");
const Coupon = require("../models/Coupon");
const { protect, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// POST /api/coupons/validate - Public validation in CartDrawer / Checkout
router.post("/validate", async (req, res) => {
  try {
    const { code } = req.body;
    if (!code || !code.trim()) {
      return res.status(400).json({ success: false, message: "Coupon code is required." });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: cleanCode, status: "Active" }).lean();

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Invalid coupon code. Try 'VMIND10'"
      });
    }

    return res.json({
      success: true,
      coupon: {
        code: coupon.code,
        discount: coupon.discount,
        type: coupon.type
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to validate coupon." });
  }
});

// GET /api/coupons (Admin)
router.get("/", protect, requireAdmin, async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, coupons });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch coupons." });
  }
});

// POST /api/coupons (Admin)
router.post("/", protect, requireAdmin, async (req, res) => {
  try {
    const { code, discount, type = "percentage" } = req.body;
    if (!code || !code.trim()) {
      return res.status(400).json({ success: false, message: "Coupon code is required." });
    }

    const cleanCode = code.trim().toUpperCase();
    const existing = await Coupon.findOne({ code: cleanCode });
    if (existing) {
      return res.status(409).json({ success: false, message: "Coupon code already exists." });
    }

    const coupon = await Coupon.create({
      code: cleanCode,
      discount: Number(discount) || 10,
      type,
      uses: 0,
      status: "Active"
    });

    return res.status(201).json({ success: true, coupon: coupon.toObject() });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create coupon." });
  }
});

// DELETE /api/coupons/:code (Admin)
router.delete("/:code", protect, requireAdmin, async (req, res) => {
  try {
    const cleanCode = req.params.code.trim().toUpperCase();
    const deleted = await Coupon.findOneAndDelete({ code: cleanCode }).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Coupon not found." });
    }

    return res.json({ success: true, code: cleanCode });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete coupon." });
  }
});

module.exports = router;
