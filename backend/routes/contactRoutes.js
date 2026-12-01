const express = require("express");
const ContactInquiry = require("../models/ContactInquiry");
const { protect, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// POST /api/contact - Submit contact inquiry
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and inquiry message are required."
      });
    }

    const inquiry = await ContactInquiry.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : "",
      message: message.trim()
    });

    return res.status(201).json({ success: true, inquiry: inquiry.toObject() });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to submit inquiry." });
  }
});

// GET /api/contact (Admin)
router.get("/", protect, requireAdmin, async (req, res) => {
  try {
    const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, inquiries });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch inquiries." });
  }
});

// PATCH /api/contact/:id (Admin)
router.patch("/:id", protect, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["New", "Reviewed", "Resolved"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value." });
    }

    const updated = await ContactInquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ success: false, message: "Inquiry not found." });
    }

    return res.json({ success: true, inquiry: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update inquiry." });
  }
});

module.exports = router;
