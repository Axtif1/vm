const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");
const { protect, optionalAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// POST /api/orders - Place new order (guest or authenticated)
router.post("/", optionalAuth, async (req, res) => {
  try {
    const {
      email,
      customer,
      firstName,
      lastName,
      address,
      apartment,
      city,
      state,
      pincode,
      phone,
      paymentMethod = "cod",
      discountCode = "",
      items = []
    } = req.body;

    const fullName = (customer || `${firstName || ""} ${lastName || ""}`).trim();
    if (!fullName || !email || !address || !city) {
      return res.status(400).json({
        success: false,
        message: "Customer name, email, shipping address, and city are required."
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must include at least one product item."
      });
    }

    // Resolve trusted product prices & prepare items
    const resolvedItems = [];
    let subtotal = 0;

    for (const item of items) {
      const qty = Math.max(1, parseInt(item.qty || item.quantity || 1, 10));
      let unitPrice = Number(item.price || 0);
      let productName = item.name || "Streetwear Apparel";
      let image = item.image || "";

      if (item.productId) {
        const dbProduct = await Product.findOne({ id: item.productId });
        if (dbProduct) {
          unitPrice = dbProduct.price;
          productName = dbProduct.name;
          image = image || dbProduct.primaryImage;
          if (typeof dbProduct.stock === "number" && dbProduct.stock > 0) {
            dbProduct.stock = Math.max(0, dbProduct.stock - qty);
            await dbProduct.save();
          }
        }
      }

      subtotal += unitPrice * qty;
      resolvedItems.push({
        productId: item.productId || "",
        name: productName,
        size: item.size || "L",
        qty,
        price: unitPrice,
        image
      });
    }

    // Apply coupon if present
    let appliedCode = "";
    let discountPercent = 0;
    let discountAmount = 0;

    if (discountCode && discountCode.trim()) {
      const cleanCode = discountCode.trim().toUpperCase();
      const coupon = await Coupon.findOne({ code: cleanCode, status: "Active" });
      if (coupon) {
        appliedCode = coupon.code;
        if (coupon.type === "percentage") {
          discountPercent = coupon.discount;
          discountAmount = Math.round((subtotal * discountPercent) / 100);
        }
        coupon.uses += 1;
        await coupon.save();
      }
    }

    const total = Math.max(0, subtotal - discountAmount);
    const orderId = `VM-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullAddress = apartment ? `${address}, ${apartment}` : address;

    const order = await Order.create({
      id: orderId,
      user: req.user ? req.user._id : null,
      customer: fullName,
      email: email.trim().toLowerCase(),
      phone: phone || "",
      city: state ? `${city}, ${state}` : city,
      state: state || "Rajasthan",
      pincode: pincode || "302012",
      address: `${fullAddress}, ${city}${state ? `, ${state}` : ""}${pincode ? ` - ${pincode}` : ""}`,
      apartment: apartment || "",
      date: "Just now",
      items: resolvedItems,
      subtotal,
      discountCode: appliedCode,
      discountPercent,
      discountAmount,
      shipping: 0,
      total,
      payment: paymentMethod === "online" ? "Prepaid UPI" : "Cash on Delivery",
      paymentMethod: paymentMethod === "online" ? "online" : "cod",
      status: "Processing"
    });

    return res.status(201).json({
      success: true,
      order: order.toObject()
    });
  } catch (error) {
    console.error("Create order error:", error);
    return res.status(500).json({ success: false, message: "Failed to place order." });
  }
});

// GET /api/orders/track/:trackingId - Public shipment tracking for /contact
router.get("/track/:trackingId", async (req, res) => {
  try {
    const rawId = req.params.trackingId.trim().toUpperCase();
    const order = await Order.findOne({
      $or: [{ id: rawId }, { awb: rawId }]
    }).lean();

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order ID or AWB number not found."
      });
    }

    const statusLabelMap = {
      Processing: "Order Confirmed & Packing at Jaipur Studio",
      Shipped: "In Transit with BlueDart Express",
      Delivered: "Delivered Successfully",
      Cancelled: "Order Cancelled"
    };

    return res.json({
      success: true,
      tracking: {
        id: order.id,
        awb: order.awb,
        status: statusLabelMap[order.status] || order.status,
        rawStatus: order.status,
        estimatedDelivery: order.status === "Delivered" ? "Delivered" : order.estimatedDelivery || "2-3 business days",
        origin: order.origin || "V-MIND Warehouse, Jaipur, Rajasthan",
        destination: order.city,
        date: order.date
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Tracking lookup failed." });
  }
});

// GET /api/orders/my - Orders for currently authenticated user
router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ user: req.user._id }, { email: req.user.email }]
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch your orders." });
  }
});

// GET /api/orders - Admin all orders list
router.get("/", protect, requireAdmin, async (req, res) => {
  try {
    const { status, search } = req.query;
    const query = {};

    if (status && status !== "all") {
      query.status = new RegExp(`^${status}$`, "i");
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [{ id: regex }, { customer: regex }, { city: regex }, { email: regex }];
    }

    const orders = await Order.find(query).sort({ createdAt: -1 }).lean();
    return res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch orders." });
  }
});

// PATCH /api/orders/:id/status - Admin update fulfillment status
router.patch("/:id/status", protect, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Processing", "Shipped", "Delivered", "Cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid order status." });
    }

    const updated = await Order.findOneAndUpdate(
      { id: req.params.id.toUpperCase() },
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    return res.json({ success: true, order: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update order status." });
  }
});

module.exports = router;
