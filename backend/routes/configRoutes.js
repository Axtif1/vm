const express = require("express");
const StoreConfig = require("../models/StoreConfig");
const { protect, requireAdmin } = require("../middleware/auth");
const {
  DEFAULT_HERO_BANNER,
  DEFAULT_CAMPAIGN_BANNER,
  DEFAULT_CATEGORY_SECTION,
  DEFAULT_SIZE_GUIDE,
  DEFAULT_NAV_LINKS,
  DEFAULT_STORE_SETTINGS
} = require("../utils/seedDefaults");

const router = express.Router();

const DEFAULTS_MAP = {
  hero_banner: DEFAULT_HERO_BANNER,
  campaign_banner: DEFAULT_CAMPAIGN_BANNER,
  category_section: DEFAULT_CATEGORY_SECTION,
  size_guide: DEFAULT_SIZE_GUIDE,
  nav_links: DEFAULT_NAV_LINKS,
  store_settings: DEFAULT_STORE_SETTINGS
};

// GET /api/config - Get all storefront CMS configurations
router.get("/", async (req, res) => {
  try {
    const docs = await StoreConfig.find().lean();
    const config = { ...DEFAULTS_MAP };
    for (const doc of docs) {
      if (doc.key && doc.data !== undefined) {
        config[doc.key] = doc.data;
      }
    }
    return res.json({ success: true, config });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch store config." });
  }
});

// GET /api/config/:key
router.get("/:key", async (req, res) => {
  try {
    const { key } = req.params;
    if (!DEFAULTS_MAP[key]) {
      return res.status(400).json({ success: false, message: "Invalid configuration key." });
    }

    const doc = await StoreConfig.findOne({ key }).lean();
    return res.json({
      success: true,
      key,
      data: doc ? doc.data : DEFAULTS_MAP[key]
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch config section." });
  }
});

// PUT /api/config/:key (Admin)
router.put("/:key", protect, requireAdmin, async (req, res) => {
  try {
    const { key } = req.params;
    if (!DEFAULTS_MAP[key]) {
      return res.status(400).json({ success: false, message: "Invalid configuration key." });
    }

    const payload = req.body.data !== undefined ? req.body.data : req.body;
    const updated = await StoreConfig.findOneAndUpdate(
      { key },
      { key, data: payload, updatedBy: req.user.email },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      success: true,
      key,
      data: updated.data
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to save config section." });
  }
});

// POST /api/config/:key/reset (Admin)
router.post("/:key/reset", protect, requireAdmin, async (req, res) => {
  try {
    const { key } = req.params;
    if (!DEFAULTS_MAP[key]) {
      return res.status(400).json({ success: false, message: "Invalid configuration key." });
    }

    const updated = await StoreConfig.findOneAndUpdate(
      { key },
      { key, data: DEFAULTS_MAP[key], updatedBy: req.user.email },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      success: true,
      key,
      data: updated.data
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to reset config section." });
  }
});

module.exports = router;
