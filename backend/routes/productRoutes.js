const express = require("express");
const Product = require("../models/Product");
const { protect, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const { category, collection, maxPrice, search, sort } = req.query;
    const query = {};

    const filterKey = collection || category;
    if (filterKey && filterKey !== "all") {
      if (filterKey === "top-wear") {
        query.category = { $in: ["t-shirts", "waffle-collection", "hoodies-jackets"] };
      } else if (filterKey === "jackets") {
        query.category = "hoodies-jackets";
      } else {
        query.$or = [{ category: filterKey }, { collections: filterKey }];
      }
    }

    if (maxPrice) {
      const parsedMax = parseFloat(maxPrice);
      if (!Number.isNaN(parsedMax)) {
        query.price = { $lte: parsedMax };
      }
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      const searchCond = [
        { name: regex },
        { category: regex },
        { subtitle: regex },
        { tag: regex },
        { id: regex }
      ];
      if (query.$or) {
        query.$and = [{ $or: query.$or }, { $or: searchCond }];
        delete query.$or;
      } else {
        query.$or = searchCond;
      }
    }

    let sortObj = { id: 1 };
    if (sort === "price-low") sortObj = { price: 1 };
    else if (sort === "price-high") sortObj = { price: -1 };
    else if (sort === "rating") sortObj = { rating: -1 };

    const products = await Product.find(query).sort(sortObj).lean();
    return res.json({ success: true, count: products.length, products });
  } catch (error) {
    console.error("Get products error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch products." });
  }
});

// GET /api/products/:idOrSlug
router.get("/:idOrSlug", async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    const product = await Product.findOne({
      $or: [{ id: idOrSlug }, { slug: idOrSlug }]
    }).lean();

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    return res.json({ success: true, product });
  } catch (error) {
    console.error("Get single product error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch product." });
  }
});

// POST /api/products (Admin)
router.post("/", protect, requireAdmin, async (req, res) => {
  try {
    const body = req.body;
    if (!body.name || body.price === undefined) {
      return res.status(400).json({ success: false, message: "Product name and price are required." });
    }

    const totalExisting = await Product.countDocuments();
    const id = body.id || `sku-${String(totalExisting + 1).padStart(2, "0")}-${Date.now().toString().slice(-3)}`;
    const baseSlug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const slug = body.slug || `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const collections = Array.isArray(body.collections) ? [...body.collections] : [];
    if (body.isNew && !collections.includes("new-arrivals")) collections.push("new-arrivals");
    if (body.isBestseller && !collections.includes("best-sellers")) collections.push("best-sellers");

    const primaryImage = body.primaryImage || "/products/sku-01/image_1.jpg";
    const product = await Product.create({
      ...body,
      id,
      slug,
      collections,
      primaryImage,
      hoverImage: body.hoverImage || primaryImage,
      gallery: Array.isArray(body.gallery) && body.gallery.length > 0 ? body.gallery : [primaryImage]
    });

    return res.status(201).json({ success: true, product: product.toObject() });
  } catch (error) {
    console.error("Create product error:", error);
    return res.status(500).json({ success: false, message: "Failed to create product." });
  }
});

// PUT /api/products/:id (Admin)
router.put("/:id", protect, requireAdmin, async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { $or: [{ id: req.params.id }, { slug: req.params.id }] },
      req.body,
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    return res.json({ success: true, product: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update product." });
  }
});

// DELETE /api/products/:id (Admin)
router.delete("/:id", protect, requireAdmin, async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({
      $or: [{ id: req.params.id }, { slug: req.params.id }]
    }).lean();

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    return res.json({ success: true, message: "Product deleted", id: deleted.id });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete product." });
  }
});

module.exports = router;
