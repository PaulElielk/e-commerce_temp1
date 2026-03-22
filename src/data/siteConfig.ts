export interface NavItem {
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    note: string;
  };
  actions: ActionLink[];
}

export interface CollectionItem {
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface StoryBlock {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavItem[];
}

export interface HomePageContent {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  headerCta: ActionLink;
  hero: HeroContent;
  collectionsTitle: string;
  collectionsDescription: string;
  collections: CollectionItem[];
  stories: StoryBlock[];
  valuesTitle: string;
  valuesDescription: string;
  values: ValueItem[];
  cta: {
    title: string;
    description: string;
    action: ActionLink;
  };
  footer: {
    blurb: string;
    groups: FooterLinkGroup[];
    legal: string;
  };
}

export type ShopCategory =
  | "all"
  | "outerwear"
  | "knitwear"
  | "tailoring"
  | "travel"
  | "accessories";

export type ShopSort = "featured" | "newest" | "price-asc" | "price-desc";

export interface ShopHeroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ShopFilterItem {
  label: string;
  value: ShopCategory;
}

export interface ShopSortItem {
  label: string;
  value: ShopSort;
}

export interface ShopProduct {
  id: string;
  name: string;
  category: Exclude<ShopCategory, "all">;
  subtitle: string;
  price: number;
  image: string;
  badge?: string;
  releaseOrder: number;
}

export interface ShopPageContent {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  headerCta: ActionLink;
  hero: ShopHeroContent;
  categories: ShopFilterItem[];
  sorts: ShopSortItem[];
  products: ShopProduct[];
  footer: {
    blurb: string;
    groups: FooterLinkGroup[];
    legal: string;
  };
}

export interface CartItemSeed {
  productId: string;
  quantity: number;
  note?: string;
}

export interface CartHeroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CartPageContent {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  headerCta: ActionLink;
  hero: CartHeroContent;
  items: CartItemSeed[];
  valueNotes: string[];
  footer: {
    blurb: string;
    groups: FooterLinkGroup[];
    legal: string;
  };
}

export interface CheckoutHeroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ShippingOption {
  id: string;
  label: string;
  detail: string;
  price: number;
}

export interface PaymentOption {
  id: string;
  label: string;
  detail: string;
}

export interface CheckoutPageContent {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  headerCta: ActionLink;
  hero: CheckoutHeroContent;
  shippingOptions: ShippingOption[];
  paymentOptions: PaymentOption[];
  trustNotes: string[];
  footer: {
    blurb: string;
    groups: FooterLinkGroup[];
    legal: string;
  };
}

export interface AuthHeroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface AuthPageContent {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  headerCta: ActionLink;
  hero: AuthHeroContent;
  benefits: string[];
  footer: {
    blurb: string;
    groups: FooterLinkGroup[];
    legal: string;
  };
}

export interface ProductDetail {
  id: string;
  description: string;
  story: string;
  highlights: string[];
  materials: string[];
  care: string[];
  sizes: string[];
  colorways: string[];
  gallery: string[];
}

export const homeContent: HomePageContent = {
  brandName: "Maison Atelier",
  announcement: "Spring capsule now live. Complimentary shipping over $200.",
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "#collections" },
    { label: "Story", href: "#story" },
    { label: "Craft", href: "#craft" },
    { label: "Cart", href: "/cart" },
    { label: "Account", href: "/auth" },
    { label: "Journal", href: "#footer" },
  ],
  headerCta: {
    label: "Shop All",
    href: "/shop",
    variant: "secondary",
  },
  hero: {
    eyebrow: "New Season / 2026",
    title: "Quiet luxury for modern movement.",
    description:
      "A curated wardrobe of refined essentials designed for longevity, comfort, and a distinct editorial silhouette.",
    image: {
      src: "/images/placeholders/hero-fashion.svg",
      alt: "Placeholder fashion campaign image",
      note: "Placeholder image. Replace at /public/images/placeholders/hero-fashion.svg",
    },
    actions: [
      { label: "Explore Collection", href: "#collections", variant: "primary" },
      { label: "View All Products", href: "/shop", variant: "secondary" },
    ],
  },
  collectionsTitle: "Featured Collections",
  collectionsDescription:
    "Seasonal edits shaped by clean tailoring, tactile surfaces, and understated confidence.",
  collections: [
    {
      title: "Tailored Essentials",
      subtitle: "Soft structure for day-to-evening balance.",
      image: "/images/placeholders/collection-tailored.svg",
      href: "/shop?category=tailoring",
    },
    {
      title: "Textured Layers",
      subtitle: "Responsible fabrics with elevated drape.",
      image: "/images/placeholders/collection-texture.svg",
      href: "/shop?category=knitwear",
    },
    {
      title: "Travel Uniform",
      subtitle: "Pack-light pieces with high versatility.",
      image: "/images/placeholders/collection-travel.svg",
      href: "/shop?category=travel",
    },
  ],
  stories: [
    {
      eyebrow: "Editorial Focus",
      title: "Built with deliberate rhythm.",
      description:
        "Each garment is designed as part of a complete visual language: restrained lines, balanced volume, and effortless pairing.",
      image: "/images/placeholders/story-rhythm.svg",
      imageAlt: "Placeholder editorial composition image",
    },
    {
      eyebrow: "From Fiber to Form",
      title: "Materials selected for feel and future.",
      description:
        "Our process prioritizes traceability, low-impact construction, and pieces intended to stay in rotation season after season.",
      image: "/images/placeholders/story-material.svg",
      imageAlt: "Placeholder material innovation image",
      reverse: true,
    },
  ],
  valuesTitle: "Innovation Meets Craft",
  valuesDescription:
    "A modern house approach that blends design precision with material responsibility.",
  values: [
    {
      title: "Responsible Sourcing",
      description:
        "Curated fibers and mills selected for lower impact and consistent quality.",
    },
    {
      title: "Precision Construction",
      description:
        "Pattern work and finishing focused on fit stability and long-term wear.",
    },
    {
      title: "Circular Mindset",
      description:
        "Design decisions that support durability, repair, and mindful ownership.",
    },
  ],
  cta: {
    title: "Build your signature wardrobe.",
    description:
      "Receive personalized recommendations and early access to limited capsule drops.",
    action: {
      label: "Join Private List",
      href: "#",
      variant: "primary",
    },
  },
  footer: {
    blurb:
      "Maison Atelier is a placeholder premium-fashion brand concept. Replace text, links, and visuals to match your production brand.",
    groups: [
      {
        title: "Shop",
        links: [
          { label: "New Arrivals", href: "/shop?sort=newest" },
          { label: "Outerwear", href: "/shop?category=outerwear" },
          { label: "Knitwear", href: "/shop?category=knitwear" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Sustainability", href: "#" },
          { label: "Journal", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Contact", href: "#" },
          { label: "Shipping", href: "#" },
          { label: "Returns", href: "#" },
        ],
      },
    ],
    legal: "(c) 2026 Maison Atelier. All placeholder assets are replaceable.",
  },
};

export const shopContent: ShopPageContent = {
  brandName: "Maison Atelier",
  announcement: "Complimentary alterations on full-price tailoring this week.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "New", href: "/shop?sort=newest" },
    { label: "Tailoring", href: "/shop?category=tailoring" },
    { label: "Cart", href: "/cart" },
    { label: "Account", href: "/auth" },
    { label: "Journal", href: "#" },
  ],
  headerCta: {
    label: "Book Styling",
    href: "/#cta",
    variant: "secondary",
  },
  hero: {
    eyebrow: "Shop / Season Edit",
    title: "Curated essentials for an editorial wardrobe.",
    description:
      "Browse placeholder products structured for clean scaling: categories, query filters, sort options, and reusable card patterns.",
  },
  categories: [
    { label: "All", value: "all" },
    { label: "Outerwear", value: "outerwear" },
    { label: "Knitwear", value: "knitwear" },
    { label: "Tailoring", value: "tailoring" },
    { label: "Travel", value: "travel" },
    { label: "Accessories", value: "accessories" },
  ],
  sorts: [
    { label: "Featured", value: "featured" },
    { label: "Newest", value: "newest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ],
  products: [
    {
      id: "mtn-001",
      name: "Lune Wool Overcoat",
      category: "outerwear",
      subtitle: "Softly structured with a fluid drape.",
      price: 460,
      image: "/images/placeholders/shop-product-01.svg",
      badge: "New",
      releaseOrder: 8,
    },
    {
      id: "mtn-002",
      name: "Noir Meridian Blazer",
      category: "tailoring",
      subtitle: "Single-breasted jacket in refined stretch wool.",
      price: 390,
      image: "/images/placeholders/shop-product-02.svg",
      releaseOrder: 6,
    },
    {
      id: "mtn-003",
      name: "Serein Cashmere Knit",
      category: "knitwear",
      subtitle: "Lightweight warmth with a clean neckline.",
      price: 240,
      image: "/images/placeholders/shop-product-03.svg",
      badge: "Best Seller",
      releaseOrder: 5,
    },
    {
      id: "mtn-004",
      name: "Transit Wide Trouser",
      category: "travel",
      subtitle: "Crease-resistant fabric for long-haul comfort.",
      price: 220,
      image: "/images/placeholders/shop-product-04.svg",
      releaseOrder: 7,
    },
    {
      id: "mtn-005",
      name: "Atelier Belted Coat",
      category: "outerwear",
      subtitle: "Minimal profile with tonal hardware.",
      price: 510,
      image: "/images/placeholders/shop-product-05.svg",
      releaseOrder: 4,
    },
    {
      id: "mtn-006",
      name: "Forma Collar Shirt",
      category: "tailoring",
      subtitle: "Relaxed fit with subtle matte sheen.",
      price: 180,
      image: "/images/placeholders/shop-product-06.svg",
      releaseOrder: 3,
    },
    {
      id: "mtn-007",
      name: "Threadline Travel Wrap",
      category: "accessories",
      subtitle: "Layering accessory in brushed merino blend.",
      price: 130,
      image: "/images/placeholders/shop-product-07.svg",
      releaseOrder: 2,
    },
    {
      id: "mtn-008",
      name: "Aria Rib Cardigan",
      category: "knitwear",
      subtitle: "Cropped silhouette with tactile rib texture.",
      price: 260,
      image: "/images/placeholders/shop-product-08.svg",
      badge: "Limited",
      releaseOrder: 1,
    },
  ],
  footer: {
    blurb:
      "Shop page content uses placeholders and can be replaced in a single config file for template reuse.",
    groups: [
      {
        title: "Shop",
        links: [
          { label: "All Products", href: "/shop" },
          { label: "Outerwear", href: "/shop?category=outerwear" },
          { label: "Tailoring", href: "/shop?category=tailoring" },
        ],
      },
      {
        title: "Info",
        links: [
          { label: "Material Story", href: "/#craft" },
          { label: "Brand Journal", href: "#" },
          { label: "Size Guide", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Contact", href: "#" },
          { label: "Shipping", href: "#" },
          { label: "Returns", href: "#" },
        ],
      },
    ],
    legal: "(c) 2026 Maison Atelier. Placeholder catalog for template setup.",
  },
};

export const cartContent: CartPageContent = {
  brandName: "Maison Atelier",
  announcement: "Your bag is reserved for 20 minutes.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Cart", href: "/cart" },
    { label: "Checkout", href: "/checkout" },
    { label: "Account", href: "/auth" },
    { label: "Journal", href: "#" },
  ],
  headerCta: {
    label: "Continue Shopping",
    href: "/shop",
    variant: "secondary",
  },
  hero: {
    eyebrow: "Cart / Atelier Selection",
    title: "Refined pieces, ready for checkout.",
    description:
      "Your curated selections are held for a limited time. Edit quantities or continue shopping before proceeding.",
  },
  items: [
    { productId: "mtn-001", quantity: 1, note: "Size M, color Oat" },
    { productId: "mtn-003", quantity: 2, note: "Size S, color Mist" },
    { productId: "mtn-007", quantity: 1, note: "One size, color Smoke" },
  ],
  valueNotes: [
    "Complimentary shipping on orders over $200",
    "Free returns within 14 days",
    "Carbon-neutral delivery option available",
  ],
  footer: {
    blurb:
      "Cart content is placeholder data for a premium fashion checkout flow. Replace with real cart data when backend is wired.",
    groups: [
      {
        title: "Shop",
        links: [
          { label: "New Arrivals", href: "/shop?sort=newest" },
          { label: "Outerwear", href: "/shop?category=outerwear" },
          { label: "Knitwear", href: "/shop?category=knitwear" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Contact", href: "#" },
          { label: "Shipping", href: "#" },
          { label: "Returns", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Sustainability", href: "#" },
          { label: "Journal", href: "#" },
        ],
      },
    ],
    legal: "(c) 2026 Maison Atelier. Placeholder cart for template setup.",
  },
};

export const checkoutContent: CheckoutPageContent = {
  brandName: "Maison Atelier",
  announcement: "Secure checkout with complimentary returns.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Cart", href: "/cart" },
    { label: "Checkout", href: "/checkout" },
    { label: "Account", href: "/auth" },
  ],
  headerCta: {
    label: "Return to Cart",
    href: "/cart",
    variant: "secondary",
  },
  hero: {
    eyebrow: "Checkout / Secure",
    title: "Finalize your curated edit.",
    description:
      "Complete your details below to reserve your order. All fields are placeholders until backend integration.",
  },
  shippingOptions: [
    {
      id: "standard",
      label: "Standard Delivery",
      detail: "3-5 business days",
      price: 18,
    },
    {
      id: "express",
      label: "Express Delivery",
      detail: "2 business days",
      price: 28,
    },
  ],
  paymentOptions: [
    { id: "card", label: "Credit Card", detail: "Visa, Mastercard, Amex" },
    { id: "installments", label: "Split Pay", detail: "Pay in 3 monthly parts" },
  ],
  trustNotes: [
    "Encrypted checkout and privacy-first handling",
    "Free returns within 14 days",
    "Carbon-neutral delivery option",
  ],
  footer: {
    blurb:
      "Checkout content is placeholder data for a premium fashion flow. Replace with live payment providers and forms.",
    groups: [
      {
        title: "Support",
        links: [
          { label: "Contact", href: "#" },
          { label: "Shipping", href: "#" },
          { label: "Returns", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Sustainability", href: "#" },
          { label: "Journal", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "#" },
          { label: "Terms", href: "#" },
          { label: "Accessibility", href: "#" },
        ],
      },
    ],
    legal: "(c) 2026 Maison Atelier. Placeholder checkout for template setup.",
  },
};

export const authContent: AuthPageContent = {
  brandName: "Maison Atelier",
  announcement: "Members receive early access to capsule drops.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Cart", href: "/cart" },
    { label: "Checkout", href: "/checkout" },
    { label: "Account", href: "/auth" },
  ],
  headerCta: {
    label: "Shop Edit",
    href: "/shop",
    variant: "secondary",
  },
  hero: {
    eyebrow: "Account / Members",
    title: "Access your curated wardrobe experience.",
    description:
      "Sign in or create an account to save favorites, track orders, and unlock early access.",
  },
  benefits: [
    "Early access to limited drops",
    "Personalized styling recommendations",
    "Saved size and fit preferences",
    "Faster checkout for future orders",
  ],
  footer: {
    blurb:
      "Auth content is placeholder data for a premium membership flow. Replace with real authentication providers.",
    groups: [
      {
        title: "Support",
        links: [
          { label: "Contact", href: "#" },
          { label: "Shipping", href: "#" },
          { label: "Returns", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Sustainability", href: "#" },
          { label: "Journal", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "#" },
          { label: "Terms", href: "#" },
          { label: "Accessibility", href: "#" },
        ],
      },
    ],
    legal: "(c) 2026 Maison Atelier. Placeholder auth flow for template setup.",
  },
};

export const productDetails: Record<string, ProductDetail> = {
  "mtn-001": {
    id: "mtn-001",
    description:
      "A softly structured overcoat that balances presence with movement. Designed to layer cleanly over tailored sets or knitwear.",
    story:
      "Cut with a long line and a subtle shoulder, this piece is built for quiet impact. The fabric holds shape while allowing ease through the sleeve.",
    highlights: [
      "Relaxed shoulder with refined shaping",
      "Hidden snap closure and clean front",
      "Mid-weight warmth for transitional wear",
    ],
    materials: ["70% wool, 20% nylon, 10% silk", "Lining: 100% cupro"],
    care: ["Dry clean only", "Store on a wide-shoulder hanger"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorways: ["Slate", "Oat", "Deep Taupe"],
    gallery: [
      "/images/placeholders/shop-product-01.svg",
      "/images/placeholders/detail-01.svg",
      "/images/placeholders/detail-02.svg",
    ],
  },
  "mtn-002": {
    id: "mtn-002",
    description:
      "A tailored blazer with a softened edge. Balanced structure and stretch make it easy to wear from day into night.",
    story:
      "Our signature lapel shape is paired with a longline cut. The result is sharp, but not rigid.",
    highlights: [
      "Single-breasted silhouette",
      "Stretch wool blend for comfort",
      "Fully lined with clean interior finish",
    ],
    materials: ["88% wool, 10% viscose, 2% elastane", "Lining: 100% cupro"],
    care: ["Dry clean only", "Steam to release wrinkles"],
    sizes: ["XS", "S", "M", "L"],
    colorways: ["Noir", "Stone", "Ink"],
    gallery: [
      "/images/placeholders/shop-product-02.svg",
      "/images/placeholders/detail-02.svg",
      "/images/placeholders/detail-03.svg",
    ],
  },
  "mtn-003": {
    id: "mtn-003",
    description:
      "Lightweight cashmere knit designed for daily rotation. Clean neckline and a subtle rib for texture.",
    story:
      "Built with a slightly boxy fit for effortless layering, this knit drapes gently without clinging.",
    highlights: [
      "Soft cashmere handfeel",
      "Ribbed cuff and hem detail",
      "Breathable warmth",
    ],
    materials: ["100% cashmere"],
    care: ["Hand wash cold", "Lay flat to dry"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorways: ["Ivory", "Mist", "Espresso"],
    gallery: [
      "/images/placeholders/shop-product-03.svg",
      "/images/placeholders/detail-03.svg",
      "/images/placeholders/detail-01.svg",
    ],
  },
  "mtn-004": {
    id: "mtn-004",
    description:
      "Wide-leg trouser engineered for travel. Crease-resistant fabric and a soft waistband for ease.",
    story:
      "Tailoring meets functionality in a pant that moves well and stays polished.",
    highlights: [
      "Elasticated back waist",
      "Front pleat for volume",
      "Wrinkle-resistant finish",
    ],
    materials: ["64% wool, 32% polyester, 4% elastane"],
    care: ["Dry clean or cool hand wash", "Low iron if needed"],
    sizes: ["XS", "S", "M", "L"],
    colorways: ["Graphite", "Warm Sand"],
    gallery: [
      "/images/placeholders/shop-product-04.svg",
      "/images/placeholders/detail-01.svg",
      "/images/placeholders/detail-02.svg",
    ],
  },
  "mtn-005": {
    id: "mtn-005",
    description:
      "Belted coat with tonal hardware and clean lines. Built to make layering look intentional.",
    story:
      "The belt placement and vent detail create a long vertical line for a sculpted silhouette.",
    highlights: [
      "Adjustable self-belt",
      "Hidden pockets",
      "Refined notch collar",
    ],
    materials: ["75% wool, 25% nylon", "Lining: 100% cupro"],
    care: ["Dry clean only", "Brush gently after wear"],
    sizes: ["S", "M", "L"],
    colorways: ["Camel", "Cinder"],
    gallery: [
      "/images/placeholders/shop-product-05.svg",
      "/images/placeholders/detail-02.svg",
      "/images/placeholders/detail-03.svg",
    ],
  },
  "mtn-006": {
    id: "mtn-006",
    description:
      "Relaxed collar shirt with a matte surface and soft drape. A clean base layer for tailoring.",
    story:
      "Designed for quiet versatility, with a length that tucks cleanly or wears loose.",
    highlights: [
      "Soft collar shape",
      "Hidden placket",
      "Subtle sheen finish",
    ],
    materials: ["60% cotton, 40% modal"],
    care: ["Machine wash cold", "Low tumble dry or hang"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorways: ["Chalk", "Stone", "Ink"],
    gallery: [
      "/images/placeholders/shop-product-06.svg",
      "/images/placeholders/detail-03.svg",
      "/images/placeholders/detail-01.svg",
    ],
  },
  "mtn-007": {
    id: "mtn-007",
    description:
      "Travel wrap designed for layering and light warmth. A compact accessory with premium texture.",
    story:
      "This wrap folds into a slim profile without losing its soft handfeel.",
    highlights: ["Brushed merino blend", "Fringe edge finish", "Lightweight warmth"],
    materials: ["90% merino, 10% nylon"],
    care: ["Hand wash cold", "Lay flat to dry"],
    sizes: ["One Size"],
    colorways: ["Sand", "Smoke", "Cocoa"],
    gallery: [
      "/images/placeholders/shop-product-07.svg",
      "/images/placeholders/detail-01.svg",
      "/images/placeholders/detail-02.svg",
    ],
  },
  "mtn-008": {
    id: "mtn-008",
    description:
      "Cropped rib cardigan with a tactile texture. Designed to pair with high-rise tailoring.",
    story:
      "Structured ribbing adds dimension while keeping the silhouette clean.",
    highlights: [
      "Button front with matte finish",
      "Rib texture throughout",
      "Soft structure",
    ],
    materials: ["55% wool, 45% cotton"],
    care: ["Hand wash cold", "Lay flat to dry"],
    sizes: ["XS", "S", "M", "L"],
    colorways: ["Shell", "Moss", "Charcoal"],
    gallery: [
      "/images/placeholders/shop-product-08.svg",
      "/images/placeholders/detail-02.svg",
      "/images/placeholders/detail-03.svg",
    ],
  },
};

export function getProductDetail(id: string): ProductDetail | undefined {
  return productDetails[id];
}
