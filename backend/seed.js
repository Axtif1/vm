require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");
const Coupon = require("./models/Coupon");
const StoreConfig = require("./models/StoreConfig");
const {
  DEFAULT_NAV_LINKS,
  DEFAULT_HERO_BANNER,
  DEFAULT_CAMPAIGN_BANNER,
  DEFAULT_CATEGORY_SECTION,
  DEFAULT_SIZE_GUIDE,
  DEFAULT_STORE_SETTINGS,
  DEFAULT_PRODUCTS,
  DEFAULT_ORDERS,
  DEFAULT_COUPONS
} = require("./utils/seedDefaults");

async function ensureDatabaseSeeded({ force = false } = {}) {
  // 1. Seed Users (Admin + Demo VIP Customer)
  const adminEmail = "admin@vmind.in";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: "V-Mind Store Admin",
      email: adminEmail,
      phone: "+91 86195 91338",
      password: process.env.ADMIN_SEED_PASSWORD || "VmindAdmin2026!",
      role: "admin",
      memberTier: "STORE ADMIN",
      joinedDate: "November 2026"
    });
  }

  const demoEmail = "arjun.sharma@vmind.in";
  const existingDemo = await User.findOne({ email: demoEmail });
  if (!existingDemo) {
    await User.create({
      name: "Arjun Sharma",
      email: demoEmail,
      phone: "+91 98290 12345",
      password: process.env.DEMO_SEED_PASSWORD || "VmindLuxury2026!",
      role: "customer",
      memberTier: "ARCHIVE VIP",
      joinedDate: "November 2026"
    });
  }

  // 2. Seed Products
  const productCount = await Product.countDocuments();
  if (force || productCount === 0) {
    for (const prod of DEFAULT_PRODUCTS) {
      await Product.findOneAndUpdate({ id: prod.id }, prod, { upsert: true, new: true });
    }
  }

  // 3. Seed Coupons
  const couponCount = await Coupon.countDocuments();
  if (force || couponCount === 0) {
    for (const coupon of DEFAULT_COUPONS) {
      await Coupon.findOneAndUpdate({ code: coupon.code }, coupon, { upsert: true, new: true });
    }
  }

  // 4. Seed Initial Orders
  const orderCount = await Order.countDocuments();
  if (force || orderCount === 0) {
    for (const ord of DEFAULT_ORDERS) {
      await Order.findOneAndUpdate({ id: ord.id }, ord, { upsert: true, new: true });
    }
  }

  // 5. Seed Store CMS Configs
  const configEntries = [
    { key: "hero_banner", data: DEFAULT_HERO_BANNER },
    { key: "campaign_banner", data: DEFAULT_CAMPAIGN_BANNER },
    { key: "category_section", data: DEFAULT_CATEGORY_SECTION },
    { key: "size_guide", data: DEFAULT_SIZE_GUIDE },
    { key: "nav_links", data: DEFAULT_NAV_LINKS },
    { key: "store_settings", data: DEFAULT_STORE_SETTINGS }
  ];

  for (const cfg of configEntries) {
    if (force) {
      await StoreConfig.findOneAndUpdate(
        { key: cfg.key },
        { key: cfg.key, data: cfg.data, updatedBy: "seed" },
        { upsert: true }
      );
    } else {
      const exists = await StoreConfig.findOne({ key: cfg.key });
      if (!exists) {
        await StoreConfig.create({ key: cfg.key, data: cfg.data, updatedBy: "seed" });
      }
    }
  }
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      await ensureDatabaseSeeded({ force: true });
      console.log("Database seeded successfully for V-MIND FASHION.");
      process.exit(0);
    } catch (err) {
      console.error("Seed failed:", err);
      process.exit(1);
    }
  })();
}

module.exports = { ensureDatabaseSeeded };
