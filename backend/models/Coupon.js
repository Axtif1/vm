const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Coupon code is required"],
      unique: true,
      uppercase: true,
      trim: true
    },
    discount: {
      type: Number,
      required: true,
      min: 0,
      max: 90
    },
    type: {
      type: String,
      enum: ["percentage", "shipping"],
      default: "percentage"
    },
    uses: {
      type: Number,
      default: 0,
      min: 0
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Coupon", couponSchema);
