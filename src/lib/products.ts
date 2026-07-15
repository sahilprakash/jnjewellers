import type {
  Category,
  Metal,
  Occasion,
  PaginatedProducts,
  Product,
  ProductFilters,
} from "./types";

/** Category catalogue — designed to map cleanly to a future CMS/DB. */
export const categories: Category[] = [
  {
    id: "cat-rings",
    slug: "rings",
    name: "Rings",
    description: "Engagement, wedding & everyday rings in gold, diamond & platinum",
    imageGradient: "from-amber-200 via-yellow-100 to-orange-100",
    productCount: 0,
  },
  {
    id: "cat-necklaces",
    slug: "necklaces",
    name: "Necklaces",
    description: "Statement necklaces, chains & chokers for every occasion",
    imageGradient: "from-rose-200 via-pink-100 to-amber-50",
    productCount: 0,
  },
  {
    id: "cat-earrings",
    slug: "earrings",
    name: "Earrings",
    description: "Studs, hoops, danglers & jhumkas crafted with precision",
    imageGradient: "from-violet-200 via-purple-100 to-fuchsia-50",
    productCount: 0,
  },
  {
    id: "cat-bangles",
    slug: "bangles",
    name: "Bangles & Bracelets",
    description: "Traditional bangles and modern bracelets in pure metals",
    imageGradient: "from-orange-200 via-amber-100 to-yellow-50",
    productCount: 0,
  },
  {
    id: "cat-pendants",
    slug: "pendants",
    name: "Pendants",
    description: "Elegant pendants with chains — gifts that sparkle",
    imageGradient: "from-sky-200 via-cyan-100 to-teal-50",
    productCount: 0,
  },
  {
    id: "cat-mangalsutra",
    slug: "mangalsutra",
    name: "Mangalsutra",
    description: "Sacred and stylish mangalsutras for the modern bride",
    imageGradient: "from-red-200 via-rose-100 to-amber-50",
    productCount: 0,
  },
];

const rawProducts: Omit<Product, "discountPercent">[] = [
  {
    id: "p1",
    slug: "celestial-diamond-solitaire-ring",
    name: "Celestial Diamond Solitaire Ring",
    brand: "JN Signature",
    categorySlug: "rings",
    description: "0.50 ct brilliant-cut diamond set in 18K white gold.",
    longDescription:
      "A timeless solitaire designed for proposals and forever moments. The Celestial features a certified brilliant-cut diamond held in a classic four-prong setting on an elegant 18K white gold band. Comes with BIS hallmark and diamond certificate.",
    price: 89999,
    mrp: 119999,
    metal: "Diamond",
    purity: "18K White Gold",
    weightGrams: 3.2,
    occasion: ["Wedding", "Gift"],
    rating: 4.8,
    reviewCount: 1240,
    inStock: true,
    stockCount: 12,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["solitaire", "engagement", "certified"],
    imageGradient: "from-slate-100 via-blue-50 to-amber-50",
    highlights: [
      "IGI certified diamond",
      "BIS hallmarked 18K gold",
      "Lifetime polish & resize (1 size)",
      "30-day easy exchange",
    ],
  },
  {
    id: "p2",
    slug: "heritage-gold-temple-necklace",
    name: "Heritage Gold Temple Necklace",
    brand: "JN Heritage",
    categorySlug: "necklaces",
    description: "22K gold temple jewellery necklace with antique finish.",
    longDescription:
      "Inspired by South Indian temple architecture, this 22K gold necklace pairs antique craftsmanship with wearable weight. Ideal for weddings and festive celebrations.",
    price: 245000,
    mrp: 268000,
    metal: "Gold",
    purity: "22K",
    weightGrams: 38.5,
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 486,
    inStock: true,
    stockCount: 4,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["temple", "bridal", "22k"],
    imageGradient: "from-yellow-200 via-amber-100 to-orange-50",
    highlights: [
      "22K BIS hallmarked gold",
      "Antique temple design",
      "Buyback & exchange eligible",
      "Complimentary jewellery box",
    ],
  },
  {
    id: "p3",
    slug: "lotus-pearl-drop-earrings",
    name: "Lotus Pearl Drop Earrings",
    brand: "JN Lumière",
    categorySlug: "earrings",
    description: "Freshwater pearl drops on rose gold lotus studs.",
    longDescription:
      "Delicate lotus motifs in 14K rose gold cradle lustrous freshwater pearls. Lightweight enough for all-day office wear, elegant enough for evenings.",
    price: 12999,
    mrp: 16999,
    metal: "Rose Gold",
    purity: "14K",
    weightGrams: 4.1,
    occasion: ["Daily Wear", "Office", "Gift"],
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    stockCount: 28,
    isBestseller: true,
    isNew: true,
    isCertified: true,
    tags: ["pearl", "lightweight", "office"],
    imageGradient: "from-rose-100 via-pink-50 to-amber-50",
    highlights: [
      "Natural freshwater pearls",
      "14K rose gold",
      "Hypoallergenic posts",
      "Gift-ready packaging",
    ],
  },
  {
    id: "p4",
    slug: "navratna-gold-bangle-pair",
    name: "Navratna Gold Bangle Pair",
    brand: "JN Heritage",
    categorySlug: "bangles",
    description: "Pair of 22K gold bangles set with navratna stones.",
    longDescription:
      "A classic navratna pair crafted in 22K gold. Each bangle balances traditional stone arrangement with a refined modern profile.",
    price: 98500,
    mrp: 112000,
    metal: "Gold",
    purity: "22K",
    weightGrams: 22.8,
    occasion: ["Festive", "Wedding", "Gift"],
    rating: 4.7,
    reviewCount: 331,
    inStock: true,
    stockCount: 7,
    isBestseller: false,
    isNew: false,
    isCertified: true,
    tags: ["navratna", "pair", "festive"],
    imageGradient: "from-amber-200 via-red-100 to-yellow-50",
    highlights: [
      "Genuine navratna stones",
      "22K BIS hallmarked",
      "Sold as a pair",
      "Free shipping & insurance",
    ],
  },
  {
    id: "p5",
    slug: "om-diamond-pendant",
    name: "Sacred Om Diamond Pendant",
    brand: "JN Signature",
    categorySlug: "pendants",
    description: "18K gold Om pendant with pave diamond accents.",
    longDescription:
      "A spiritual classic reimagined with micro-pave diamonds. Includes an adjustable 18-inch gold chain.",
    price: 24999,
    mrp: 32999,
    metal: "Diamond",
    purity: "18K Yellow Gold",
    weightGrams: 2.6,
    occasion: ["Daily Wear", "Gift", "Festive"],
    rating: 4.5,
    reviewCount: 2104,
    inStock: true,
    stockCount: 35,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["om", "spiritual", "chain-included"],
    imageGradient: "from-yellow-100 via-amber-50 to-stone-100",
    highlights: [
      "Chain included",
      "Pave diamond detailing",
      "18K gold",
      "Everyday wearable",
    ],
  },
  {
    id: "p6",
    slug: "modern-mangalsutra-black-bead",
    name: "Modern Black Bead Mangalsutra",
    brand: "JN Bridal",
    categorySlug: "mangalsutra",
    description: "Lightweight daily-wear mangalsutra with diamond pendant.",
    longDescription:
      "Designed for the modern bride who wants tradition without the weight. Black beads with a diamond-studded pendant on a fine gold chain.",
    price: 18999,
    mrp: 24999,
    metal: "Gold",
    purity: "18K",
    weightGrams: 5.4,
    occasion: ["Daily Wear", "Wedding"],
    rating: 4.7,
    reviewCount: 1560,
    inStock: true,
    stockCount: 19,
    isBestseller: true,
    isNew: true,
    isCertified: true,
    tags: ["mangalsutra", "lightweight", "daily"],
    imageGradient: "from-stone-200 via-yellow-50 to-amber-100",
    highlights: [
      "Lightweight daily wear",
      "Diamond pendant",
      "18K gold",
      "Adjustable length",
    ],
  },
  {
    id: "p7",
    slug: "platinum-loveband-couple-rings",
    name: "Platinum LoveBand Couple Rings",
    brand: "JN Platinum",
    categorySlug: "rings",
    description: "Matching platinum bands with subtle diamond line.",
    longDescription:
      "A pair of platinum bands finished with a discreet diamond channel. Comfort-fit interiors for all-day wear.",
    price: 72000,
    mrp: 85000,
    metal: "Platinum",
    purity: "950 Platinum",
    weightGrams: 8.0,
    occasion: ["Wedding", "Gift"],
    rating: 4.8,
    reviewCount: 674,
    inStock: true,
    stockCount: 9,
    isBestseller: false,
    isNew: true,
    isCertified: true,
    tags: ["couple", "platinum", "bands"],
    imageGradient: "from-slate-200 via-zinc-100 to-stone-50",
    highlights: [
      "950 platinum",
      "His & hers pair",
      "Comfort fit",
      "Free engraving",
    ],
  },
  {
    id: "p8",
    slug: "meenakari-chandbali-earrings",
    name: "Meenakari Chandbali Earrings",
    brand: "JN Heritage",
    categorySlug: "earrings",
    description: "Hand-painted meenakari chandbalis in 22K gold.",
    longDescription:
      "Royal chandbalis with hand-finished meenakari enamel work. A showpiece for weddings and festive gatherings.",
    price: 56000,
    mrp: 64000,
    metal: "Gold",
    purity: "22K",
    weightGrams: 14.2,
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 218,
    inStock: true,
    stockCount: 5,
    isBestseller: false,
    isNew: false,
    isCertified: true,
    tags: ["meenakari", "chandbali", "bridal"],
    imageGradient: "from-red-200 via-amber-100 to-yellow-50",
    highlights: [
      "Hand meenakari work",
      "22K gold",
      "Secure butterfly backs",
      "Bridal collection",
    ],
  },
  {
    id: "p9",
    slug: "silver-oxidised-layered-necklace",
    name: "Oxidised Silver Layered Necklace",
    brand: "JN Silver",
    categorySlug: "necklaces",
    description: "Statement oxidised silver layers with ghungroo accents.",
    longDescription:
      "Boho-chic oxidised silver necklace with multi-layer design. Perfect for festive fusion outfits and gifts under budget.",
    price: 2499,
    mrp: 3999,
    metal: "Silver",
    purity: "925 Sterling",
    weightGrams: 28,
    occasion: ["Festive", "Daily Wear", "Gift"],
    rating: 4.3,
    reviewCount: 3421,
    inStock: true,
    stockCount: 120,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["oxidised", "budget", "statement"],
    imageGradient: "from-zinc-300 via-stone-200 to-neutral-100",
    highlights: [
      "925 sterling silver",
      "Anti-tarnish coating",
      "Adjustable chain",
      "Under ₹3,000",
    ],
  },
  {
    id: "p10",
    slug: "tennis-bracelet-lab-diamonds",
    name: "Lab-Grown Diamond Tennis Bracelet",
    brand: "JN Lumière",
    categorySlug: "bangles",
    description: "3 ct tw lab-grown diamonds on 18K white gold.",
    longDescription:
      "A brilliant tennis bracelet featuring ethically grown diamonds. Same fire, smarter price, full certification.",
    price: 64999,
    mrp: 89999,
    metal: "Diamond",
    purity: "18K White Gold",
    weightGrams: 9.5,
    occasion: ["Wedding", "Gift", "Office"],
    rating: 4.6,
    reviewCount: 512,
    inStock: true,
    stockCount: 11,
    isBestseller: true,
    isNew: true,
    isCertified: true,
    tags: ["lab-grown", "tennis", "ethical"],
    imageGradient: "from-sky-100 via-slate-50 to-blue-50",
    highlights: [
      "Lab-grown diamonds",
      "IGI certified",
      "Secure box clasp",
      "Ethical & sustainable",
    ],
  },
  {
    id: "p11",
    slug: "heart-locket-rose-gold",
    name: "Heart Locket Pendant – Rose Gold",
    brand: "JN Lumière",
    categorySlug: "pendants",
    description: "Openable heart locket in 14K rose gold with chain.",
    longDescription:
      "Keep a photo or note close. Smooth rose gold heart locket with secure clasp and matching chain.",
    price: 15999,
    mrp: 19999,
    metal: "Rose Gold",
    purity: "14K",
    weightGrams: 3.8,
    occasion: ["Gift", "Daily Wear"],
    rating: 4.4,
    reviewCount: 980,
    inStock: true,
    stockCount: 22,
    isBestseller: false,
    isNew: false,
    isCertified: true,
    tags: ["locket", "gift", "heart"],
    imageGradient: "from-rose-200 via-pink-100 to-red-50",
    highlights: [
      "Openable locket",
      "14K rose gold",
      "Chain included",
      "Ideal gift",
    ],
  },
  {
    id: "p12",
    slug: "gold-coin-5g-24k",
    name: "24K Gold Coin 5g – Lakshmi",
    brand: "JN Bullion",
    categorySlug: "pendants",
    description: "Investment-grade 24K gold coin with Lakshmi motif.",
    longDescription:
      "Pure 24K (999) gold coin for gifting and investment. Sealed packaging with assay certificate.",
    price: 48500,
    mrp: 49900,
    metal: "Gold",
    purity: "24K (999)",
    weightGrams: 5,
    occasion: ["Gift", "Festive"],
    rating: 4.9,
    reviewCount: 4200,
    inStock: true,
    stockCount: 50,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["coin", "investment", "24k"],
    imageGradient: "from-yellow-300 via-amber-200 to-yellow-100",
    highlights: [
      "999 purity 24K gold",
      "Assay certified",
      "Sealed mint pack",
      "Buyback available",
    ],
  },
  {
    id: "p13",
    slug: "stackable-thin-gold-rings-set",
    name: "Stackable Thin Gold Rings (Set of 3)",
    brand: "JN Signature",
    categorySlug: "rings",
    description: "Mix-and-match 18K yellow gold stacker rings.",
    longDescription:
      "Three slender 18K gold bands designed to stack or wear alone. Minimal, modern, endlessly versatile.",
    price: 21999,
    mrp: 27999,
    metal: "Gold",
    purity: "18K",
    weightGrams: 4.5,
    occasion: ["Daily Wear", "Office", "Gift"],
    rating: 4.5,
    reviewCount: 765,
    inStock: true,
    stockCount: 16,
    isBestseller: false,
    isNew: true,
    isCertified: true,
    tags: ["stackable", "minimal", "set"],
    imageGradient: "from-amber-100 via-yellow-50 to-orange-50",
    highlights: [
      "Set of 3 rings",
      "18K gold",
      "Comfort fit",
      "Mix & match styles",
    ],
  },
  {
    id: "p14",
    slug: "kundan-bridal-necklace-set",
    name: "Kundan Bridal Necklace Set",
    brand: "JN Bridal",
    categorySlug: "necklaces",
    description: "Complete kundan set with necklace, earrings & maang tikka.",
    longDescription:
      "A full bridal ensemble in gold-plated kundan with pearls. Lightweight alloy base for long wedding-day comfort.",
    price: 8999,
    mrp: 14999,
    metal: "Gold",
    purity: "Gold plated",
    weightGrams: 85,
    occasion: ["Wedding", "Festive"],
    rating: 4.2,
    reviewCount: 1890,
    inStock: true,
    stockCount: 40,
    isBestseller: true,
    isNew: false,
    isCertified: false,
    tags: ["kundan", "bridal-set", "affordable"],
    imageGradient: "from-red-100 via-amber-50 to-yellow-100",
    highlights: [
      "3-piece bridal set",
      "Lightweight wear",
      "Pearl & kundan work",
      "Wedding ready",
    ],
  },
  {
    id: "p15",
    slug: "hoop-earrings-medium-gold",
    name: "Medium Gold Hoop Earrings",
    brand: "JN Signature",
    categorySlug: "earrings",
    description: "Classic medium hoops in 18K yellow gold.",
    longDescription:
      "The everyday hoop done right — balanced weight, polished finish, secure latch-back closure.",
    price: 34999,
    mrp: 39999,
    metal: "Gold",
    purity: "18K",
    weightGrams: 6.8,
    occasion: ["Daily Wear", "Office"],
    rating: 4.6,
    reviewCount: 1102,
    inStock: true,
    stockCount: 14,
    isBestseller: false,
    isNew: false,
    isCertified: true,
    tags: ["hoops", "classic", "everyday"],
    imageGradient: "from-yellow-200 via-amber-50 to-stone-50",
    highlights: [
      "18K yellow gold",
      "Latch-back security",
      "Medium 30mm size",
      "Everyday essential",
    ],
  },
  {
    id: "p16",
    slug: "silver-anklet-pair-ghungroo",
    name: "Silver Anklet Pair with Ghungroo",
    brand: "JN Silver",
    categorySlug: "bangles",
    description: "925 silver payal pair with soft ghungroo chime.",
    longDescription:
      "Traditional payal redesigned for comfort. Soft chime ghungroos, adjustable links, sold as a pair.",
    price: 3299,
    mrp: 4499,
    metal: "Silver",
    purity: "925 Sterling",
    weightGrams: 32,
    occasion: ["Festive", "Daily Wear", "Gift"],
    rating: 4.4,
    reviewCount: 2560,
    inStock: true,
    stockCount: 80,
    isBestseller: true,
    isNew: false,
    isCertified: true,
    tags: ["anklet", "payal", "silver"],
    imageGradient: "from-stone-200 via-zinc-100 to-neutral-50",
    highlights: [
      "Sold as pair",
      "925 silver",
      "Adjustable",
      "Soft ghungroo sound",
    ],
  },
];

function withDiscount(p: Omit<Product, "discountPercent">): Product {
  const discountPercent = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return { ...p, discountPercent };
}

export const products: Product[] = rawProducts.map(withDiscount);

// Keep category counts in sync
for (const cat of categories) {
  cat.productCount = products.filter((p) => p.categorySlug === cat.slug).length;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getBestsellers(limit = 8): Product[] {
  return products
    .filter((p) => p.isBestseller)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return products.filter((p) => p.isNew).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug || p.metal === product.metal)
    )
    .slice(0, limit);
}

/** Scalable query layer — swap this for SQL/Algolia later without UI changes. */
export function queryProducts(filters: ProductFilters = {}): PaginatedProducts {
  const {
    category,
    metal,
    occasion,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    query,
    sort = "relevance",
    page = 1,
    pageSize = 12,
  } = filters;

  let result = [...products];

  if (category) {
    result = result.filter((p) => p.categorySlug === category);
  }
  if (metal?.length) {
    result = result.filter((p) => metal.includes(p.metal));
  }
  if (occasion?.length) {
    result = result.filter((p) =>
      occasion.some((o) => p.occasion.includes(o))
    );
  }
  if (minPrice != null) {
    result = result.filter((p) => p.price >= minPrice);
  }
  if (maxPrice != null) {
    result = result.filter((p) => p.price <= maxPrice);
  }
  if (minRating != null) {
    result = result.filter((p) => p.rating >= minRating);
  }
  if (inStockOnly) {
    result = result.filter((p) => p.inStock);
  }
  if (query?.trim()) {
    const q = query.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.metal.toLowerCase().includes(q) ||
        p.categorySlug.includes(q)
    );
  }

  switch (sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      result.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    case "newest":
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    default:
      result.sort((a, b) => {
        const score = (p: Product) =>
          (p.isBestseller ? 1000 : 0) + p.rating * 100 + p.reviewCount / 10;
        return score(b) - score(a);
      });
  }

  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  const items = result.slice(start, start + pageSize);

  return { items, total, page: safePage, pageSize, totalPages };
}

export const ALL_METALS: Metal[] = [
  "Gold",
  "Silver",
  "Platinum",
  "Rose Gold",
  "Diamond",
];

export const ALL_OCCASIONS: Occasion[] = [
  "Daily Wear",
  "Wedding",
  "Festive",
  "Office",
  "Gift",
];

export const PRICE_BUCKETS = [
  { label: "Under ₹5,000", min: 0, max: 5000 },
  { label: "₹5,000 – ₹15,000", min: 5000, max: 15000 },
  { label: "₹15,000 – ₹50,000", min: 15000, max: 50000 },
  { label: "₹50,000 – ₹1,00,000", min: 50000, max: 100000 },
  { label: "Above ₹1,00,000", min: 100000, max: 10_000_000 },
] as const;
