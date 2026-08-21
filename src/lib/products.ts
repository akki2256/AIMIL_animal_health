export type ProductCategory = "pets" | "livestock" | "poultry" | "combo";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  reviews: number;
  /** Average rating out of 5 */
  rating?: number;
  badge?: string;
  category: ProductCategory;
  concern: string;
  tone: string;
  tab: "bestsellers" | "new" | "combos";
  /** Path under /public, e.g. /products/flexi-paw.webp */
  image?: string;
};

export const products: Product[] = [
  {
    id: "flexi-paw",
    slug: "aimil-flexi-paw-pet-liquid",
    name: "AIMIL Flexi Paw Pet Liquid 200ml",
    description: "Scientifically formulated herbal support for joint mobility and agile pets.",
    price: 634,
    reviews: 1280,
    rating: 4.8,
    badge: "Best Seller",
    category: "pets",
    concern: "Bones & Joint Wellness",
    tone: "#2F6B4F",
    tab: "bestsellers",
    image: "/products/flexi-paw.webp",
  },
  {
    id: "amlycure-ds",
    slug: "amlycure-ds-pet-liquid",
    name: "Amlycure D.S Pet Liquid 200ml",
    description: "Trusted liver corrective formula for everyday pet wellness.",
    price: 278,
    originalPrice: 320,
    reviews: 942,
    rating: 4.7,
    badge: "Vet Favourite",
    category: "pets",
    concern: "Liver Care",
    tone: "#1F5C4A",
    tab: "bestsellers",
    image: "/products/amlycure-ds.webp",
  },
  {
    id: "amyron",
    slug: "amyron-pet-liquid",
    name: "Amyron Pet Liquid 200ml",
    description: "Natural restorative tonic for immunity, energy and vitality.",
    price: 186,
    originalPrice: 220,
    reviews: 2104,
    rating: 4.9,
    badge: "Top Rated",
    category: "pets",
    concern: "Immunity & Energy",
    tone: "#3A6B3C",
    tab: "bestsellers",
    image: "/products/amyron.webp",
  },
  {
    id: "pet-bliss",
    slug: "aimil-pet-bliss-pet-liquid",
    name: "AIMIL Pet Bliss Pet Liquid 200ml",
    description: "Soothing herbal blend crafted to support calm and emotional balance.",
    price: 363,
    reviews: 687,
    rating: 4.6,
    category: "pets",
    concern: "Calm & Comfort",
    tone: "#4A6B5A",
    tab: "bestsellers",
    image: "/products/pet-bliss.webp",
  },
  {
    id: "neeri-kft",
    slug: "neeri-kft-pet-liquid",
    name: "Neeri KFT Pet Liquid 200ml",
    description: "Innovative herbal approach for kidney care and urinary wellness.",
    price: 625,
    originalPrice: 699,
    reviews: 534,
    badge: "New Launch",
    category: "pets",
    concern: "Kidney Care",
    tone: "#265D6B",
    tab: "new",
    image: "/products/neeri-kft.webp",
  },
  {
    id: "zymnet-plus",
    slug: "zymnet-plus-pet-drops",
    name: "Zymnet Plus Pet Drops 60ml",
    description: "Natural gut regulator enriched with prebiotics for happy digestion.",
    price: 275,
    reviews: 811,
    category: "pets",
    concern: "Digestive Care",
    tone: "#6B5A2F",
    tab: "new",
    image: "/products/zymnet-plus.jpg",
  },
  {
    id: "boniheal",
    slug: "boniheal-pet-liquid",
    name: "Boniheal Pet Liquid 200ml",
    description: "Supports maintenance of normal bone strength in growing and ageing pets.",
    price: 570,
    reviews: 456,
    category: "pets",
    concern: "Bones & Joint Wellness",
    tone: "#5A6B3A",
    tab: "bestsellers",
    image: "/products/boniheal.webp",
  },
  {
    id: "furpaw",
    slug: "furpaw-pet-oral-liquid",
    name: "Furpaw Pet Oral Liquid 200ml",
    description: "Natural oral skin & coat enricher for a healthy, glossy shine.",
    price: 513,
    originalPrice: 580,
    reviews: 1023,
    badge: "Popular",
    category: "pets",
    concern: "Skin & Coat Care",
    tone: "#6B3A4A",
    tab: "bestsellers",
    image: "/products/furpaw.webp",
  },
  {
    id: "jufex-forte",
    slug: "jufex-forte-pet-liquid",
    name: "Jufex Forte Pet Liquid 100ml",
    description: "Upgraded herbal support for tough cough and respiratory comfort.",
    price: 158,
    reviews: 390,
    category: "pets",
    concern: "Respiratory Health",
    tone: "#3A5A6B",
    tab: "new",
    image: "/products/jufex-forte.webp",
  },
  {
    id: "mep-x",
    slug: "aimil-mep-x-plus",
    name: "AIMIL MEP-X Plus Feed Supplement 5KG",
    description: "Super combo of minerals, energy & protein for livestock performance.",
    price: 750,
    originalPrice: 834,
    reviews: 312,
    category: "livestock",
    concern: "Livestock",
    tone: "#3D5A3A",
    tab: "bestsellers",
    image: "/products/mep-x.webp",
  },
  {
    id: "amlycure-vet",
    slug: "amlycure-ds-vet-syrup",
    name: "Amlycure D.S Vet Syrup",
    description: "Dependable liver corrective and protective syrup for livestock.",
    price: 615,
    originalPrice: 661,
    reviews: 278,
    category: "livestock",
    concern: "Livestock",
    tone: "#2A5548",
    tab: "bestsellers",
    image: "/products/amlycure-ds.webp",
  },
  {
    id: "amyron-poultry",
    slug: "amyron-vet-syrup-poultry",
    name: "Amyron Vet Syrup (P)",
    description: "Herbal tonic for growth, immunity and stress-free poultry flocks.",
    price: 353,
    originalPrice: 372,
    reviews: 201,
    category: "poultry",
    concern: "Poultry",
    tone: "#4A6B3C",
    tab: "bestsellers",
    image: "/products/amyron.webp",
  },
  {
    id: "combo-liver",
    slug: "liver-care-duo",
    name: "Liver Care Duo — Amlycure + Amyron",
    description: "Complete liver & vitality support pack for your pet.",
    price: 399,
    originalPrice: 464,
    reviews: 289,
    badge: "Combo Deal",
    category: "combo",
    concern: "Combos",
    tone: "#2A5548",
    tab: "combos",
    image: "/products/amlycure-ds.webp",
  },
  {
    id: "combo-joint",
    slug: "mobility-glow-combo",
    name: "Mobility & Glow Combo — Flexi Paw + Furpaw",
    description: "Joint agility plus coat shine — the everyday wellness pair.",
    price: 999,
    originalPrice: 1147,
    reviews: 156,
    badge: "Save More",
    category: "combo",
    concern: "Combos",
    tone: "#3A5A4A",
    tab: "combos",
    image: "/products/flexi-paw.webp",
  },
];

export const shopCategories = [
  { label: "Shop Pet Wellness", href: "/#pets", hint: "Dogs & Cats", tone: "#1a5c3a" },
  { label: "Shop Livestock", href: "/#products", hint: "Farm Animals", tone: "#2f5c4a" },
  { label: "Shop Poultry", href: "/#products", hint: "Birds & Flocks", tone: "#3a6b3c" },
  { label: "Shop Combos", href: "/#combos", hint: "Save More", tone: "#5a4a2f" },
] as const;

export const petConcerns = [
  "Immunity & Energy",
  "Respiratory Health",
  "Bones & Joint Wellness",
  "Kidney Care",
  "Digestive Care",
  "Skin & Coat Care",
  "Liver Care",
] as const;

export const trustStats = [
  {
    highlight: "Support of 2,50,000+",
    label: "Happy Pet Parents",
    detail: "Trusted across India for everyday animal wellness.",
  },
  {
    highlight: "Unique",
    label: "Herbal Formulations",
    detail: "Each batch undergoes strict quality checks for purity.",
  },
  {
    highlight: "Science + Ayurveda",
    label: "Clinically Crafted",
    detail: "Herbs backed by studies and time-tested principles.",
  },
  {
    highlight: "Trusted by Experts",
    label: "Expert Care",
    detail: "Born from AIMIL Pharma’s veterinary heritage.",
  },
  {
    highlight: "30+ Years",
    label: "Clean, Conscious Care",
    detail: "No shortcuts — herbal care that respects animal wellbeing.",
  },
] as const;

export const homeStory = {
  eyebrow: "Rooted in Results. Proven by People.",
  title: "Ancient wisdom for modern animal care",
  body: "AIMILVETS is a return to balance for pets, livestock and poultry. Born from Indian Ayurvedic & herbal wisdom and refined for today’s animals, we create potent, honest formulations that fit seamlessly into daily care routines.",
  cta: { label: "Shop All", href: "/#products" },
  image: "/story/animal-health-mark.webp",
  imageAlt: "AIMIL Animal Health logo",
} as const;

export const blogs = [
  {
    title: "How to Support Your Pet’s Joint Health Naturally",
    excerpt: "Simple Ayurvedic habits that keep paws playful for longer.",
    tag: "Pets",
    slug: "pet-joint-health",
  },
  {
    title: "Liver Care for Pets: Signs, Support & Daily Routines",
    excerpt: "What every pet parent should know about hepatic wellness.",
    tag: "Wellness",
    slug: "pet-liver-care",
  },
  {
    title: "Digestive Balance in Dogs & Cats: A Herbal Approach",
    excerpt: "Why gut health sits at the centre of animal vitality.",
    tag: "Nutrition",
    slug: "pet-digestive-balance",
  },
  {
    title: "Livestock Performance: Minerals, Energy & Protein",
    excerpt: "How feed supplements fit into modern farm care.",
    tag: "Livestock",
    slug: "livestock-performance",
  },
] as const;

export function getProductsByTab(tab: Product["tab"]) {
  return products.filter((p) => p.tab === tab);
}

export function getFeaturedProducts(limit = 4) {
  return products.filter((p) => p.tab === "bestsellers").slice(0, limit);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => {
    const haystack = [p.name, p.description, p.concern, p.category, p.badge ?? ""]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q) || q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function discountPercent(price: number, originalPrice?: number) {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/** Explicit rating or a stable dummy score from product id (4.2–4.9). */
export function getProductRating(product: Product): number {
  if (typeof product.rating === "number") {
    return Math.min(5, Math.max(0, product.rating));
  }
  let hash = 0;
  for (const c of product.id) hash = (hash + c.charCodeAt(0)) % 8;
  return Math.round((4.2 + hash * 0.1) * 10) / 10;
}
