export type NavLink = {
  label: string;
  href: string;
};

export type BrandConstants = {
  name: string;
  tagline: string;
  cta: string;
  ctaHref: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "#products" },
  { label: "Collections", href: "#collections" },
  { label: "Sale", href: "#sale" },
  { label: "About", href: "#about" },
];

export const brand: BrandConstants = {
  name: "Lumière",
  tagline: "Curated for the way you live.",
  cta: "Shop Now",
  ctaHref: "#products",
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  description: string;
};

export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "all", label: "All Products" },
  { id: "home", label: "Home & Living" },
  { id: "wellness", label: "Wellness" },
  { id: "accessories", label: "Accessories" },
  { id: "lighting", label: "Lighting" },
];