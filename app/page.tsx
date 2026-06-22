"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Star, ShoppingBag, ArrowRight, Check, Truck, RefreshCw, Shield, Heart, ChevronRight, Sparkles } from 'lucide-react';
import { brand, categories, type Category } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline mock data ────────────────────────────────────────────────────────

const products = [
  {
    id: "p1",
    name: "Linen Cloud Throw",
    category: "home",
    price: 89,
    originalPrice: 120,
    rating: 4.9,
    reviewCount: 214,
    image: "http://parachutehome.com/cdn/shop/files/cloud-linen-gauze-throw-bone_01_aa1d7894-0a89-49f0-9b63-4cf0b4aeee5f.jpg?v=1762839028",
    badge: "Best Seller",
    description: "Stonewashed Belgian linen, impossibly soft. Drapes beautifully over any sofa.",
  },
  {
    id: "p2",
    name: "Hinoki Bath Salts",
    category: "wellness",
    price: 42,
    rating: 4.8,
    reviewCount: 98,
    image: "http://www.amayori.com/cdn/shop/products/Hinoki-Onsen-SHizumi-Luxury-Bath-Salts_-Amayori_1024x.jpg?v=1591029927",
    badge: "New",
    description: "Japanese cypress and mineral salts for a restorative evening ritual.",
  },
  {
    id: "p3",
    name: "Matte Ceramic Mug Set",
    category: "home",
    price: 64,
    rating: 4.7,
    reviewCount: 176,
    image: "https://i.etsystatic.com/18944861/r/il/d741a5/3329426136/il_570xN.3329426136_1vcs.jpg",
    description: "Hand-thrown stoneware in four earthy glazes. Dishwasher safe.",
  },
  {
    id: "p4",
    name: "Amber Glass Diffuser",
    category: "lighting",
    price: 78,
    originalPrice: 95,
    rating: 4.9,
    reviewCount: 132,
    image: "https://i.etsystatic.com/14899509/r/il/19bcbf/2988850312/il_fullxfull.2988850312_nkvv.jpg",
    badge: "Sale",
    description: "Warm amber glass with a signature sandalwood and vetiver blend.",
  },
  {
    id: "p5",
    name: "Silk Eye Mask",
    category: "wellness",
    price: 38,
    rating: 4.6,
    reviewCount: 89,
    image: "https://www.silkandwillow.com/cdn/shop/files/hotpeonyeyemask-9.jpg?v=1772836188&width=3761",
    description: "22-momme mulberry silk. Adjustable strap, total blackout.",
  },
  {
    id: "p6",
    name: "Woven Rattan Tray",
    category: "home",
    price: 55,
    rating: 4.8,
    reviewCount: 143,
    image: "https://images.thdstatic.com/productImages/e50f4427-e0a1-4e4e-abf5-0fd73b3d33a8/svn/natural-happimess-decorative-trays-try1000a-66_600.jpg",
    badge: "New",
    description: "Hand-woven by artisans in Lombok. Perfect for styling or serving.",
  },
  {
    id: "p7",
    name: "Leather Card Wallet",
    category: "accessories",
    price: 72,
    rating: 4.7,
    reviewCount: 201,
    image: "https://buffalojackson.com/cdn/shop/files/roosevekt-buffalo-leather-grain-ID-wallet-1-lifestyle_2000x.jpg?v=1755630456",
    description: "Full-grain vegetable-tanned leather. Holds 6 cards, ages beautifully.",
  },
  {
    id: "p8",
    name: "Beeswax Pillar Candle",
    category: "lighting",
    price: 34,
    rating: 4.9,
    reviewCount: 267,
    image: "https://m.media-amazon.com/images/I/71dZ-SyWiHL.jpg",
    description: "Pure beeswax with a cotton wick. Burns clean for 40+ hours.",
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Margot L.",
    location: "Paris",
    avatar: "https://m.media-amazon.com/images/I/912lIKSQigL._AC_UF1000,1000_QL80_.jpg",
    rating: 5,
    text: "The linen throw arrived beautifully packaged. It's become the centrepiece of my living room. The quality is genuinely exceptional.",
    product: "Linen Cloud Throw",
  },
  {
    id: "t2",
    name: "James K.",
    location: "London",
    avatar: "https://www.cultclassicmag.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fcultclassic%2FZtsdkxoQrfVKlzDS_0025_22.jpg%3Fauto%3Dformat%2Ccompress&w=3840&q=75",
    rating: 5,
    text: "I've ordered from Lumière three times now. Every piece feels considered and intentional. The ceramic mugs are a daily joy.",
    product: "Matte Ceramic Mug Set",
  },
  {
    id: "t3",
    name: "Sofia R.",
    location: "New York",
    avatar: "https://static.vesselfinder.net/ship-photo/9530967-636015406-7c5f4aa31e100d523dfa31650ac84cf5/1?v1",
    rating: 5,
    text: "Fast shipping, gorgeous packaging, and the diffuser smells incredible. This is my go-to for gifts and for myself.",
    product: "Amber Glass Diffuser",
  },
];

const valueProps = [
  {
    icon: Truck,
    title: "Free Shipping Over $75",
    description: "Complimentary delivery on all orders above $75. Express options available at checkout.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Not in love? Return any item within 30 days for a full refund, no questions asked.",
  },
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every product is sourced directly from verified makers and artisans we trust.",
  },
  {
    icon: Heart,
    title: "Ethically Sourced",
    description: "We partner only with makers who share our commitment to fair wages and sustainability.",
  },
];

const collections = [
  {
    id: "c1",
    title: "The Morning Ritual",
    subtitle: "Wellness",
    description: "Start each day with intention. Curated tools for a slower, more nourishing morning.",
    image: "https://cdn.sanity.io/images/ruord509/production/a270bb6acf40cc4b121fd220b4274aa798ce2660-800x800.jpg?w=3840&q=75&fit=clip&auto=format",
    count: 14,
    accent: "bg-amber-50",
    textAccent: "text-amber-700",
  },
  {
    id: "c2",
    title: "Living Spaces",
    subtitle: "Home & Living",
    description: "Objects that earn their place. Thoughtfully designed for the rooms you love most.",
    image: "https://www.ocregister.com/wp-content/uploads/migration/mah/mah5jj-b781002595z.120120916202253000g7718spem.2.jpg?w=620",
    count: 22,
    accent: "bg-indigo-50",
    textAccent: "text-indigo-700",
  },
  {
    id: "c3",
    title: "Carry & Keep",
    subtitle: "Accessories",
    description: "Everyday companions built to last. Leather, brass, and natural materials only.",
    image: "https://shop.gathergoodsco.com/cdn/shop/files/75da0ae48b9df90beb1c04557991ab57b324840743ea72ea04061f28b36f2968.jpg?v=1737935928",
    count: 11,
    accent: "bg-stone-100",
    textAccent: "text-stone-700",
  },
];

// ─── Sub-components (inline) ─────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">({count})</span>
    </div>
  );
}

interface ProductCardProps {
  product: (typeof products)[0];
  index: number;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.07 },
  }),
};

function ProductCard({ product, index }: ProductCardProps) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] hover:shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.16)] transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
              product.badge === "Sale"
                ? "bg-rose-500 text-white"
                : product.badge === "New"
                ? "bg-indigo-600 text-white"
                : "bg-amber-400 text-amber-900"
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={() => setWished((w) => !w)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm border border-black/5 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              wished ? "fill-rose-500 text-rose-500" : "text-slate-400"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-medium text-indigo-600 uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-semibold text-slate-900 text-sm leading-snug mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>
        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200 ${
              added
                ? "bg-green-500 text-white"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 pt-20">
        {/* Subtle mesh glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-indigo-100/50 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-amber-50/60 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="max-w-xl"
            >
              <motion.div variants={fadeInUp} className="mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  New arrivals for Spring 2025
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.08] tracking-tight text-balance mb-6"
              >
                Objects worth
                <br />
                <span className="text-indigo-600 italic">living with.</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-slate-600 leading-relaxed text-pretty mb-8 max-w-md"
              >
                {brand.tagline} Lumière brings together the finest home goods,
                wellness essentials, and everyday accessories from independent
                makers around the world.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center gap-3"
              >
                <Link
                  href={brand.ctaHref}
                  className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-indigo-700 transition-all duration-200 shadow-[0_4px_14px_rgba(79,70,229,0.35)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.45)] hover:-translate-y-0.5"
                >
                  {brand.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#collections"
                  className="inline-flex items-center gap-2 text-slate-700 font-semibold px-6 py-3 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
                >
                  View Collections
                </Link>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-6 mt-10 pt-8 border-t border-slate-100"
              >
                {[
                  { value: "4,800+", label: "Happy customers" },
                  { value: "98%", label: "5-star reviews" },
                  { value: "60+", label: "Artisan makers" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-slate-900 font-playfair">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: hero image grid */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)]">
                  <img
                    src="http://parachutehome.com/cdn/shop/files/cloud-linen-gauze-throw-bone_01_aa1d7894-0a89-49f0-9b63-4cf0b4aeee5f.jpg?v=1762839028"
                    alt="Linen Cloud Throw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)]">
                  <img
                    src="https://i.etsystatic.com/18944861/r/il/d741a5/3329426136/il_570xN.3329426136_1vcs.jpg"
                    alt="Ceramic Mug Set"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-square shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)]">
                  <img
                    src="https://i.etsystatic.com/14899509/r/il/19bcbf/2988850312/il_fullxfull.2988850312_nkvv.jpg"
                    alt="Amber Glass Diffuser"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)]">
                  <img
                    src="https://images.thdstatic.com/productImages/e50f4427-e0a1-4e4e-abf5-0fd73b3d33a8/svn/natural-happimess-decorative-trays-try1000a-66_600.jpg"
                    alt="Woven Rattan Tray"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
                className="absolute -bottom-4 -left-6 bg-white rounded-2xl px-4 py-3 shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] border border-black/5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">4.9 / 5.0</p>
                  <p className="text-xs text-slate-500">Avg. rating</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUE PROPS ──────────────────────────────────────────────────── */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {valueProps.map((vp) => (
              <motion.div
                key={vp.title}
                variants={fadeInUp}
                className="flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5">
                  <vp.icon className="w-4.5 h-4.5 text-indigo-600 w-[18px] h-[18px]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">
                    {vp.title}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5 hidden sm:block">
                    {vp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── COLLECTIONS ──────────────────────────────────────────────────── */}
      <section id="collections" className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-12"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3"
            >
              Curated Collections
            </motion.p>
            <div className="flex items-end justify-between gap-4">
              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance max-w-sm"
              >
                Shop by story.
              </motion.h2>
              <motion.a
                variants={fadeInUp}
                href="#products"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                All products <ChevronRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Large card */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="md:col-span-2 group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-auto md:min-h-[420px] cursor-pointer"
            >
              <img
                src={collections[0]?.image ?? ""}
                alt={collections[0]?.title ?? ""}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span
                  className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${collections[0]?.accent ?? ""} ${collections[0]?.textAccent ?? ""}`}
                >
                  {collections[0]?.subtitle ?? ""}
                </span>
                <h3 className="font-playfair text-3xl font-bold text-white mb-2">
                  {collections[0]?.title ?? ""}
                </h3>
                <p className="text-sm text-white/80 max-w-xs leading-relaxed mb-4">
                  {collections[0]?.description ?? ""}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white transition-colors">
                  Explore {collections[0]?.count ?? 0} pieces{" "}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Stacked small cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-5"
            >
              {collections.slice(1).map((col) => (
                <motion.div
                  key={col.id}
                  variants={fadeInUp}
                  className="group relative rounded-3xl overflow-hidden flex-1 min-h-[190px] cursor-pointer"
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-2 ${col.accent} ${col.textAccent}`}
                    >
                      {col.subtitle}
                    </span>
                    <h3 className="font-playfair text-xl font-bold text-white mb-1">
                      {col.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-white transition-colors">
                      {col.count} pieces <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────────────────────────────── */}
      <section id="products" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3"
            >
              Featured Products
            </motion.p>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
              >
                Handpicked for you.
              </motion.h2>
            </div>

            {/* Category filter */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat: Category) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-[0_2px_8px_rgba(79,70,229,0.3)]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="#collections"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 border border-slate-200 px-6 py-3 rounded-full hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
            >
              View all products <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SALE BANNER ──────────────────────────────────────────────────── */}
      <section
        id="sale"
        className="relative overflow-hidden bg-indigo-600 py-20 md:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/40 blur-[80px]" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-700/40 blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="inline-block text-xs font-bold text-indigo-200 uppercase tracking-widest mb-4">
                Limited Time
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
                Up to 30% off
                <br />
                select pieces.
              </h2>
              <p className="text-indigo-200 leading-relaxed mb-8 max-w-md">
                Our seasonal edit is here. Discover reduced prices on bestselling
                home goods, wellness essentials, and more. While stocks last.
              </p>
              <Link
                href="#products"
                className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full hover:bg-indigo-50 transition-all duration-200 shadow-lg"
              >
                Shop the Sale <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-4"
            >
              {products
                .filter((p) => p.originalPrice)
                .slice(0, 4)
                .map((p, i) => (
                  <motion.div
                    key={p.id}
                    variants={scaleIn}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-white truncate">
                        {p.name}
                      </p>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-sm font-bold text-white">
                          ${p.price}
                        </span>
                        {p.originalPrice && (
                          <span className="text-xs text-indigo-300 line-through">
                            ${p.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3"
            >
              Customer Stories
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance"
            >
              Loved by thousands.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`bg-white rounded-2xl p-6 border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] ${
                  i === 1 ? "md:mt-6" : ""
                }`}
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed text-sm mb-5">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t.location} &middot; {t.product}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT / BRAND STORY ──────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image collage */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.12)]">
                  <img
                    src="https://imageio.forbes.com/blogs-images/timmaurer/files/2016/05/Artisan-2.jpg?height=456&width=711&fit=bounds"
                    alt="Artisan at work"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4 pt-10">
                  <div className="rounded-2xl overflow-hidden aspect-square shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.12)]">
                    <img
                      src="https://www.azocleantech.com/images/Article_Images/ImageForArticle_1855_17228665237388872.jpg"
                      alt="Sustainable packaging"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.12)]">
                    <img
                      src="https://images.squarespace-cdn.com/content/v1/62bb50103b0e2d47f4124c56/a1700aaf-110c-4ca9-a125-a37756f15999/TCH202335.jpg"
                      alt="Curated home goods"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                className="absolute -right-4 top-1/2 -translate-y-1/2 bg-indigo-600 text-white rounded-2xl px-5 py-4 shadow-xl"
              >
                <p className="text-3xl font-bold font-playfair">60+</p>
                <p className="text-xs text-indigo-200 mt-0.5">Artisan partners</p>
              </motion.div>
            </motion.div>

            {/* Copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-4"
              >
                Our Story
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance mb-6"
              >
                Made with care,
                <br />
                chosen with purpose.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-slate-600 leading-relaxed mb-4 text-pretty"
              >
                Lumière was founded on a simple belief: the objects we surround
                ourselves with should be beautiful, functional, and made to last.
                We travel the world to find makers who share that conviction.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-slate-600 leading-relaxed mb-8 text-pretty"
              >
                Every product in our collection is selected by hand. We visit
                workshops, test materials, and build long-term relationships with
                the artisans behind each piece. No mass production. No
                compromises.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-3 mb-8">
                {[
                  "Certified fair-trade partnerships",
                  "Carbon-neutral shipping on all orders",
                  "Plastic-free, recyclable packaging",
                  "1% of revenue donated to reforestation",
                ].map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeInUp}
                    className="flex items-center gap-3 text-sm text-slate-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-indigo-600" />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeInUp}>
                <Link
                  href="#products"
                  className="inline-flex items-center gap-2 bg-slate-900 text-white font-semibold px-6 py-3 rounded-full hover:bg-slate-800 transition-all duration-200"
                >
                  Explore the collection <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ───────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div
              variants={scaleIn}
              className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-white tracking-tight text-balance mb-4"
            >
              First to know.
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-slate-400 leading-relaxed mb-8 text-pretty"
            >
              Join 12,000 subscribers who get early access to new arrivals,
              exclusive offers, and stories from our makers. Unsubscribe anytime.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <NewsletterForm />
            </motion.div>
            <motion.p
              variants={fadeInUp}
              className="text-xs text-slate-600 mt-4"
            >
              No spam. No sharing. Just good things.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center gap-2 text-green-400 font-semibold text-sm mx-auto">
        <Check className="w-4 h-4" /> You&apos;re on the list. Welcome!
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 w-full"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        className="flex-1 bg-white/10 border border-white/15 text-white placeholder:text-slate-500 text-sm px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-indigo-500 transition-all duration-200 whitespace-nowrap shadow-[0_4px_14px_rgba(79,70,229,0.4)]"
      >
        Subscribe
      </button>
    </form>
  );
}