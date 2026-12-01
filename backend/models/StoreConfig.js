const mongoose = require("mongoose");

const storeConfigSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: [
        "hero_banner",
        "campaign_banner",
        "category_section",
        "size_guide",
        "nav_links",
        "store_settings"
      ]
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    updatedBy: {
      type: String,
      default: "system"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("StoreConfig", storeConfigSchema);
