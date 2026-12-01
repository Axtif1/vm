const DEFAULT_NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "NEW ARRIVAL", href: "/shop?collection=new-arrivals" },
  { label: "BEST SELLER", href: "/shop?collection=best-sellers" },
  {
    label: "TOP WEAR",
    href: "/shop?category=top-wear",
    children: [
      { label: "ALL TOP WEAR", href: "/shop?category=top-wear" },
      { label: "T-SHIRTS", href: "/shop?category=t-shirts" },
      { label: "WAFFLE COLLECTION", href: "/shop?collection=waffle-collection" },
      { label: "HOODIES & SWEATSHIRTS", href: "/shop?category=hoodies-jackets" },
      { label: "SHIRTS & JACKETS", href: "/shop?category=jackets" }
    ]
  },
  {
    label: "BOTTOMS",
    href: "/shop?category=bottoms",
    children: [
      { label: "ALL BOTTOMS", href: "/shop?category=bottoms" },
      { label: "SWEATPANTS", href: "/shop?category=bottoms" },
      { label: "CARGOS & DENIMS", href: "/shop?category=bottoms" }
    ]
  },
  { label: "WINTER COLLECTION", href: "/shop?collection=winter-collection" },
  { label: "THE ₹1499 COLLECTION", href: "/shop?maxPrice=1500" },
  { label: "CONTACT US", href: "/contact" }
];

const DEFAULT_HERO_BANNER = {
  subtitle: "SEASONAL DROP • WINTER ARCHIVE '26",
  headline: "NOW LIVE: NEW ARRIVALS",
  tagline: "Heavyweight cotton, textured waffle knits, and architectural outerwear crafted in Jaipur.",
  primaryBtnText: "SHOP NEW ARRIVALS",
  primaryBtnLink: "/shop?collection=new-arrivals",
  secondaryBtnText: "WAFFLE COLLECTION",
  secondaryBtnLink: "/shop?collection=waffle-collection",
  videoUrl: "/videos/hero_reel.mp4",
  posterUrl: "/products/sku-09/image_1.jpg",
  isVisible: true
};

const DEFAULT_CAMPAIGN_BANNER = {
  tagline: "SEASONAL CAMPAIGN",
  title: "WINTER COLLECTION '26",
  description:
    "Engineered to confront the cold with heavyweight brushed fleece clasp hoodies, double-canvassed utility jackets, and relaxed garment-dyed bottoms.",
  primaryBtnText: "EXPLORE WINTER DROP",
  primaryBtnLink: "/shop?collection=winter-collection",
  secondaryBtnText: "VIEW BEST SELLERS",
  secondaryBtnLink: "/shop?collection=best-sellers",
  videoUrl: "/videos/campaign_winter_1.mp4",
  posterUrl: "/products/sku-03/image_1.jpg",
  reelBadge: "Campaign Reel • Winter Archive",
  locationBadge: "Shot on Location • Jaipur",
  isVisible: true
};

const DEFAULT_CATEGORY_SECTION = {
  eyebrow: "CURATED CATALOG",
  title: "SHOP BY CATEGORY",
  isVisible: true,
  tiles: [
    {
      id: "cat-1",
      title: "TOP WEAR",
      subtitle: "Heavyweight Boxy Tees",
      image: "/products/sku-01/image_1.jpg",
      href: "/shop?category=t-shirts"
    },
    {
      id: "cat-2",
      title: "WAFFLE KNITS",
      subtitle: "240 GSM Signature Weave",
      image: "/products/sku-02/image_1.jpg",
      href: "/shop?collection=waffle-collection"
    },
    {
      id: "cat-3",
      title: "WINTER OUTERWEAR",
      subtitle: "Metal Clasp Hoodies & Fleece",
      image: "/products/sku-03/image_1.jpg",
      href: "/shop?collection=winter-collection"
    },
    {
      id: "cat-4",
      title: "BOTTOMS & PANTS",
      subtitle: "Baggy Washed Sweatpants",
      image: "/products/sku-05/image_1.jpg",
      href: "/shop?category=bottoms"
    }
  ]
};

const DEFAULT_SIZE_GUIDE = {
  buttonText: "Size Guide",
  modalTitle: "Size Guide",
  unit: "Inches",
  note: "* Note: Our garments are engineered with relaxed, drop-shoulder proportions. If you prefer a tighter or standard silhouette, size down one size.",
  rows: [
    { size: "XS", chest: "40", length: "27", shoulder: "19.5" },
    { size: "S", chest: "42", length: "28", shoulder: "20.5" },
    { size: "M", chest: "44", length: "29", shoulder: "21.5" },
    { size: "L", chest: "46", length: "30", shoulder: "22.5" },
    { size: "XL", chest: "48", length: "31", shoulder: "23.5" },
    { size: "XXL", chest: "50", length: "32", shoulder: "24.5" },
    { size: "XXXL", chest: "52", length: "33", shoulder: "25.5" }
  ]
};

const DEFAULT_STORE_SETTINGS = {
  brandName: "V-MIND FASHION",
  warehouseAddress: "Sirsi Road, Jaipur, Rajasthan 302012, India",
  supportLine: "+91 86195 91338 (Mon–Sat 11:30 AM – 7:00 PM IST)",
  supportEmail: "info@vmindfashion.com",
  exchangeWindowDays: 4
};

const DEFAULT_PRODUCTS = [
  {
    id: "sku-01",
    slug: "noir-heavyweight-drop-shoulder-tee",
    name: "Noir Heavyweight Drop-Shoulder Tee",
    subtitle: "260 GSM Combed Cotton • Deep Black Wash",
    price: 1499,
    originalPrice: 1999,
    category: "t-shirts",
    collections: ["new-arrivals", "best-sellers"],
    isNew: true,
    isBestseller: true,
    isWinter: false,
    isWaffle: false,
    tag: "BEST SELLER",
    stock: 14,
    rating: 4.9,
    reviewsCount: 46,
    primaryImage: "/products/sku-01/image_1.jpg",
    hoverImage: "/products/sku-01/image_2.jpg",
    video: "/videos/promo_reel_1.mp4",
    gallery: [
      "/products/sku-01/image_1.jpg",
      "/products/sku-01/image_2.jpg",
      "/products/sku-01/image_3.jpg",
      "/products/sku-01/image_4.jpg",
      "/products/sku-01/image_5.jpg",
      "/products/sku-01/image_6.jpg",
      "/products/sku-01/image_7.jpg",
      "/products/sku-01/image_8.jpg",
      "/products/sku-01/image_9.jpg"
    ],
    description:
      "Cut with a contemporary dropped shoulder and relaxed boxy chest, this heavy-weight tee is crafted from 260 GSM 100% combed cotton. Features twin-needle reinforced hems and a ribbed crewneck collar that maintains shape over repeated wears.",
    fabric: "100% Premium Combed Cotton (260 GSM)",
    fit: "Relaxed Boxy Fit with Dropped Shoulder. Model is 6'0\" (183cm) wearing Size Large.",
    care: "Machine wash cold with similar colors inside out. Tumble dry low or hang dry in shade.",
    colors: [{ name: "Deep Noir", hex: "#121216" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-02",
    slug: "espresso-washed-waffle-henley",
    name: "Espresso Washed Waffle Henley",
    subtitle: "240 GSM Waffle Weave • Vintage Mineral Wash",
    price: 1799,
    originalPrice: 2299,
    category: "waffle-collection",
    collections: ["new-arrivals", "waffle-collection", "best-sellers"],
    isNew: true,
    isBestseller: true,
    isWinter: true,
    isWaffle: true,
    tag: "WAFFLE ARCHIVE",
    stock: 11,
    rating: 4.88,
    reviewsCount: 38,
    primaryImage: "/products/sku-02/image_1.jpg",
    hoverImage: "/products/sku-02/image_2.jpg",
    video: "/videos/campaign_winter_2.mp4",
    gallery: [
      "/products/sku-02/image_1.jpg",
      "/products/sku-02/image_2.jpg",
      "/products/sku-02/image_3.jpg",
      "/products/sku-02/image_4.jpg",
      "/products/sku-02/image_5.jpg",
      "/products/sku-02/image_6.jpg",
      "/products/sku-02/image_7.jpg",
      "/products/sku-02/image_8.jpg"
    ],
    description:
      "Our signature waffle knit henley shirt rendered in a rich espresso tone with a custom enzyme mineral wash. Featuring a 3-button placket with tonal matte buttons, ribbed wrist cuffs, and breathable thermal warmth.",
    fabric: "100% Breathable Cotton Waffle (240 GSM)",
    fit: "Oversized Streetwear Silhouette with Ribbed Trims. Model is 6'1\" (185cm) wearing Size Large.",
    care: "Gentle machine wash cold. Do not bleach. Dry flat to preserve waffle texture.",
    colors: [{ name: "Espresso Brown", hex: "#3C201C" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-03",
    slug: "burgundy-clasp-boxy-hoodie",
    name: "Burgundy Clasp Boxy Hoodie",
    subtitle: "340 GSM Heavyweight Fleece • Custom Metal Clasp",
    price: 2999,
    originalPrice: 3999,
    category: "hoodies-jackets",
    collections: ["new-arrivals", "winter-collection", "best-sellers"],
    isNew: true,
    isBestseller: true,
    isWinter: true,
    isWaffle: false,
    tag: "WINTER '26",
    stock: 8,
    rating: 4.95,
    reviewsCount: 52,
    primaryImage: "/products/sku-03/image_1.jpg",
    hoverImage: "/products/sku-03/image_2.jpg",
    video: "/videos/campaign_winter_1.mp4",
    gallery: [
      "/products/sku-03/image_1.jpg",
      "/products/sku-03/image_2.jpg",
      "/products/sku-03/image_3.jpg",
      "/products/sku-03/image_4.jpg",
      "/products/sku-03/image_5.jpg",
      "/products/sku-03/image_6.jpg",
      "/products/sku-03/image_7.jpg",
      "/products/sku-03/image_8.jpg"
    ],
    description:
      "Engineered for winter warmth and striking streetwear visual aesthetics. Made from ultra-dense 340 GSM brushed fleece with a double-layered hood, kangaroo pouch pocket, and an architectural silver metal front clasp closure.",
    fabric: "80% Heavy Cotton Fleece, 20% Polyester (340 GSM)",
    fit: "Structured Boxy Fit with Wide Shoulders and Dropped Sleeves. True to size for oversized look.",
    care: "Machine wash cold inside out with like colors. Do not iron directly on metal hardware.",
    colors: [{ name: "Burgundy Wine", hex: "#6C2C32" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-04",
    slug: "washed-slate-heavyweight-tee",
    name: "Washed Slate Heavyweight Tee",
    subtitle: "260 GSM Slub Cotton • Vintage Acid Wash",
    price: 1499,
    originalPrice: 1999,
    category: "t-shirts",
    collections: ["new-arrivals", "best-sellers"],
    isNew: true,
    isBestseller: true,
    isWinter: false,
    isWaffle: false,
    tag: "HOT SELLER",
    stock: 19,
    rating: 4.87,
    reviewsCount: 31,
    primaryImage: "/products/sku-04/image_1.jpg",
    hoverImage: "/products/sku-04/image_2.jpg",
    video: "/videos/promo_reel_2.mp4",
    gallery: [
      "/products/sku-04/image_1.jpg",
      "/products/sku-04/image_2.jpg",
      "/products/sku-04/image_3.jpg",
      "/products/sku-04/image_4.jpg",
      "/products/sku-04/image_5.jpg",
      "/products/sku-04/image_6.jpg",
      "/products/sku-04/image_7.jpg"
    ],
    description:
      "An understated streetwear essential featuring an artisanal washed slate tone. Finished with a subtle vintage wash that softens each fiber while retaining substantial drape and silhouette.",
    fabric: "100% Pre-Shrunk Ringspun Cotton (260 GSM)",
    fit: "Relaxed Everyday Oversized Fit. Model is 5'11\" (180cm) wearing Size Medium.",
    care: "Wash cold, hang dry. Color softens beautifully with wear.",
    colors: [{ name: "Washed Slate", hex: "#5C5C60" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-05",
    slug: "midnight-navy-relaxed-cargo",
    name: "Midnight Navy Relaxed Cargo",
    subtitle: "Heavyweight Cotton Twill • 6-Pocket Tactical Design",
    price: 2499,
    originalPrice: 3199,
    category: "bottoms",
    collections: ["new-arrivals", "winter-collection"],
    isNew: true,
    isBestseller: false,
    isWinter: true,
    isWaffle: false,
    tag: "NEW DROP",
    stock: 12,
    rating: 4.82,
    reviewsCount: 24,
    primaryImage: "/products/sku-05/image_1.jpg",
    hoverImage: "/products/sku-05/image_2.jpg",
    video: "/videos/campaign_winter_4.mp4",
    gallery: [
      "/products/sku-05/image_1.jpg",
      "/products/sku-05/image_2.jpg",
      "/products/sku-05/image_3.jpg",
      "/products/sku-05/image_4.jpg",
      "/products/sku-05/image_5.jpg",
      "/products/sku-05/image_6.jpg",
      "/products/sku-05/image_7.jpg",
      "/products/sku-05/image_8.jpg",
      "/products/sku-05/image_9.jpg"
    ],
    description:
      "Constructed with durable high-density cotton twill, these midnight navy cargo trousers boast gusseted bellows pockets, elasticized drawstring waistband, and adjustable toggle ankles for versatile styling.",
    fabric: "100% Heavy Duty Cotton Twill",
    fit: "Relaxed Wide Leg with Adjustable Ankle Cuffs.",
    care: "Machine wash cold with similar colors. Line dry recommended.",
    colors: [{ name: "Midnight Navy", hex: "#2E3645" }],
    sizes: ["30", "32", "34", "36", "38"]
  },
  {
    id: "sku-06",
    slug: "vintage-bone-waffle-long-sleeve",
    name: "Vintage Bone Waffle Long Sleeve",
    subtitle: "240 GSM Textured Waffle • Subtle Ice Lilac Undertone",
    price: 1899,
    originalPrice: 2499,
    category: "waffle-collection",
    collections: ["waffle-collection", "winter-collection"],
    isNew: false,
    isBestseller: true,
    isWinter: true,
    isWaffle: true,
    tag: "WAFFLE CLASSIC",
    stock: 15,
    rating: 4.91,
    reviewsCount: 39,
    primaryImage: "/products/sku-06/image_1.jpg",
    hoverImage: "/products/sku-06/image_2.jpg",
    video: "/videos/campaign_winter_3.mp4",
    gallery: [
      "/products/sku-06/image_1.jpg",
      "/products/sku-06/image_2.jpg",
      "/products/sku-06/image_3.jpg",
      "/products/sku-06/image_4.jpg",
      "/products/sku-06/image_5.jpg",
      "/products/sku-06/image_6.jpg",
      "/products/sku-06/image_7.jpg",
      "/products/sku-06/image_8.jpg",
      "/products/sku-06/image_9.jpg"
    ],
    description:
      "Soft to the touch and thermal insulating, our vintage bone waffle long sleeve delivers lightweight breathability and comfort. An ideal layering piece under outerwear or worn standalone.",
    fabric: "100% Ringspun Cotton Waffle (240 GSM)",
    fit: "Relaxed Long-Sleeve Silhouette with Ribbed Neckline and Cuffs.",
    care: "Gentle machine wash cold. Do not tumble dry hot.",
    colors: [{ name: "Vintage Bone", hex: "#E1DEF1" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-07",
    slug: "chalk-white-oversized-graphic-tee",
    name: "Chalk White Oversized Graphic Tee",
    subtitle: "240 GSM Pure Cotton • High-Density Screenprint",
    price: 1399,
    originalPrice: 1899,
    category: "t-shirts",
    collections: ["new-arrivals", "best-sellers"],
    isNew: true,
    isBestseller: true,
    isWinter: false,
    isWaffle: false,
    tag: "POPULAR",
    stock: 22,
    rating: 4.86,
    reviewsCount: 41,
    primaryImage: "/products/sku-07/image_1.jpg",
    hoverImage: "/products/sku-07/image_2.jpg",
    video: "/videos/promo_reel_1.mp4",
    gallery: [
      "/products/sku-07/image_1.jpg",
      "/products/sku-07/image_2.jpg",
      "/products/sku-07/image_3.jpg",
      "/products/sku-07/image_4.jpg",
      "/products/sku-07/image_5.jpg",
      "/products/sku-07/image_6.jpg",
      "/products/sku-07/image_7.jpg"
    ],
    description:
      "Classic clean streetwear aesthetic rendered in chalk white. Features a crisp silhouette, ribbed collar band, and durable premium cotton that resists color yellowing.",
    fabric: "100% Premium Cotton (240 GSM)",
    fit: "Oversized Street Fit. Drop shoulder silhouette.",
    care: "Wash cold, hang dry. Turn inside out before washing.",
    colors: [{ name: "Chalk White", hex: "#F3F2F7" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-08",
    slug: "shadow-black-baggy-sweatpants",
    name: "Shadow Black Baggy Sweatpants",
    subtitle: "320 GSM French Terry • Wide Cuffed Leg",
    price: 2299,
    originalPrice: 2899,
    category: "bottoms",
    collections: ["best-sellers", "winter-collection"],
    isNew: false,
    isBestseller: true,
    isWinter: true,
    isWaffle: false,
    tag: "COZY ESSENTIAL",
    stock: 16,
    rating: 4.93,
    reviewsCount: 57,
    primaryImage: "/products/sku-08/image_1.jpg",
    hoverImage: "/products/sku-08/image_2.jpg",
    video: "/videos/campaign_winter_5.mp4",
    gallery: [
      "/products/sku-08/image_1.jpg",
      "/products/sku-08/image_2.jpg",
      "/products/sku-08/image_3.jpg",
      "/products/sku-08/image_4.jpg",
      "/products/sku-08/image_5.jpg",
      "/products/sku-08/image_6.jpg",
      "/products/sku-08/image_7.jpg"
    ],
    description:
      "The ultimate relaxed sweatpant built from 320 GSM loopback French terry. Designed with deep side pockets, back patch pocket, thick cotton drawcord with metal aglets, and roomy stack over sneakers.",
    fabric: "100% French Terry Cotton (320 GSM)",
    fit: "Baggy Relaxed Fit with Stacking Ankle Cuffs.",
    care: "Machine wash cold with similar dark garments.",
    colors: [{ name: "Shadow Black", hex: "#201E1E" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "sku-09",
    slug: "vmind-signature-crimson-jacket",
    name: "V-MIND Signature Crimson Jacket",
    subtitle: "Heavyweight Washed Canvas • Satin Lining",
    price: 3499,
    originalPrice: 4499,
    category: "hoodies-jackets",
    collections: ["new-arrivals", "winter-collection"],
    isNew: true,
    isBestseller: false,
    isWinter: true,
    isWaffle: false,
    tag: "SIGNATURE DROP",
    stock: 7,
    rating: 4.98,
    reviewsCount: 27,
    primaryImage: "/products/sku-09/image_1.jpg",
    hoverImage: "/products/sku-09/image_2.jpg",
    video: "/videos/hero_reel.mp4",
    gallery: [
      "/products/sku-09/image_1.jpg",
      "/products/sku-09/image_2.jpg",
      "/products/sku-09/image_3.jpg",
      "/products/sku-09/image_4.jpg",
      "/products/sku-09/image_5.jpg",
      "/products/sku-09/image_6.jpg",
      "/products/sku-09/image_7.jpg"
    ],
    description:
      "Our hero winter jacket crafted in the signature V-MIND crimson shade. Built with rugged heavyweight washed cotton canvas, antique silver heavy-gauge zipper, quilted inner thermal lining, and dual side welt pockets.",
    fabric: "100% Heavy Washed Cotton Canvas with Diamond Quilted Lining",
    fit: "Boxy Cropped Silhouette with Dropped Shoulders. True to size.",
    care: "Specialist clean or dry clean recommended. Spot clean with damp cloth.",
    colors: [{ name: "V-MIND Crimson", hex: "#87171F" }],
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

const DEFAULT_ORDERS = [
  {
    id: "VM-90412",
    customer: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "+91 98290 12345",
    city: "Jaipur, RJ",
    state: "Rajasthan",
    pincode: "302021",
    address: "B-42, Vaishali Nagar, Jaipur - 302021",
    date: "Today, 04:22 PM",
    items: [{ productId: "sku-03", name: "Frost Clasp Hoodie - Black", size: "L", qty: 1, price: 3999 }],
    subtotal: 3999,
    discountPercent: 0,
    discountAmount: 0,
    total: 3999,
    payment: "Prepaid UPI",
    paymentMethod: "online",
    status: "Processing",
    awb: "BLUEDART-8829104"
  },
  {
    id: "VM-90411",
    customer: "Rohan Varma",
    email: "rohan.v@outlook.com",
    phone: "+91 98201 44556",
    city: "Mumbai, MH",
    state: "Maharashtra",
    pincode: "400050",
    address: "Flat 402, Sea Green Apts, Bandra West, Mumbai - 400050",
    date: "Today, 02:15 PM",
    items: [
      { productId: "sku-02", name: "Raglan Waffle Navy T-Shirt", size: "M", qty: 1, price: 1999 },
      { productId: "sku-08", name: "Baggy Washed Sweatpants", size: "M", qty: 1, price: 2499 }
    ],
    subtotal: 4498,
    discountPercent: 0,
    discountAmount: 0,
    total: 4498,
    payment: "Prepaid UPI",
    paymentMethod: "online",
    status: "Shipped",
    awb: "BLUEDART-8829103"
  },
  {
    id: "VM-90410",
    customer: "Kabir Mehta",
    email: "kabir.mehta@yahoo.com",
    phone: "+91 98110 77889",
    city: "New Delhi, DL",
    state: "Delhi",
    pincode: "110016",
    address: "H-19, Hauz Khas Enclave, New Delhi - 110016",
    date: "Yesterday",
    items: [{ productId: "sku-09", name: "Double-Canvassed Utility Jacket", size: "XL", qty: 1, price: 4299 }],
    subtotal: 4299,
    discountPercent: 0,
    discountAmount: 0,
    total: 4299,
    payment: "Cash on Delivery",
    paymentMethod: "cod",
    status: "Delivered",
    awb: "BLUEDART-8829102"
  },
  {
    id: "VM-90409",
    customer: "Ishaan Singhania",
    email: "ishaan.s@gmail.com",
    phone: "+91 98450 22334",
    city: "Bengaluru, KA",
    state: "Karnataka",
    pincode: "560038",
    address: "32, 12th Main, Indiranagar, Bengaluru - 560038",
    date: "21 Nov 2026",
    items: [{ productId: "sku-01", name: "Heavyweight Boxy Tee - Vintage Black", size: "L", qty: 2, price: 1499 }],
    subtotal: 2998,
    discountPercent: 0,
    discountAmount: 0,
    total: 2998,
    payment: "Prepaid UPI",
    paymentMethod: "online",
    status: "Delivered",
    awb: "BLUEDART-8829101"
  },
  {
    id: "VM-90408",
    customer: "Aditya Jain",
    email: "aditya.jain@gmail.com",
    phone: "+91 98230 99881",
    city: "Pune, MH",
    state: "Maharashtra",
    pincode: "411001",
    address: "B-2, Koregaon Park, Pune - 411001",
    date: "20 Nov 2026",
    items: [{ productId: "sku-02", name: "Signature Waffle Henley - Olive", size: "S", qty: 1, price: 1799 }],
    subtotal: 1799,
    discountPercent: 0,
    discountAmount: 0,
    total: 1799,
    payment: "Prepaid UPI",
    paymentMethod: "online",
    status: "Delivered",
    awb: "BLUEDART-8829100"
  }
];

const DEFAULT_COUPONS = [
  { code: "VMIND10", discount: 10, type: "percentage", uses: 48, status: "Active" },
  { code: "FIRVT10", discount: 10, type: "percentage", uses: 14, status: "Active" },
  { code: "WELCOME20", discount: 20, type: "percentage", uses: 32, status: "Active" },
  { code: "WINTER20", discount: 20, type: "percentage", uses: 29, status: "Active" },
  { code: "FIRSTORDER", discount: 15, type: "percentage", uses: 112, status: "Active" },
  { code: "FREESHIP", discount: 0, type: "shipping", uses: 87, status: "Active" }
];

module.exports = {
  DEFAULT_NAV_LINKS,
  DEFAULT_HERO_BANNER,
  DEFAULT_CAMPAIGN_BANNER,
  DEFAULT_CATEGORY_SECTION,
  DEFAULT_SIZE_GUIDE,
  DEFAULT_STORE_SETTINGS,
  DEFAULT_PRODUCTS,
  DEFAULT_ORDERS,
  DEFAULT_COUPONS
};
