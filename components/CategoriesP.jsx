"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical } from "lucide-react";
import Img from "@/components/ui/Img";
import { categories, categoryCoverImages } from "@/lib/products";

const MOLECULE_IMAGE = "/images/molecule.webp";

/* Every product category, with a cover photo taken from its first product */
const featured = categories.map((c) => ({
  slug: c.id,
  name: c.label,
  desc: c.tagline,
  img: categoryCoverImages(c.id),
  href: `/products?category=${c.id}`,
}));

function Molecule({ className = "", delay = 0, blur = 0, opacity = 1, rotate = 0, flip = false }) {
  return (
    <motion.img
      src={MOLECULE_IMAGE}
      alt=""
      aria-hidden="true"
      draggable={false}
      initial={{ rotate }}
      animate={{ y: [0, -14, 0], rotate: [rotate, rotate + 4, rotate] }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none absolute select-none object-contain ${className}`}
      style={{
        filter: blur ? `blur(${blur}px)` : undefined,
        opacity,
        scaleX: flip ? -1 : 1,
      }}
    />
  );
}

/* One category card in the grid */
function CategoryCard({ c, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.06 }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <Link
        href={c.href}
        className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#dbe6f5] bg-white text-left shadow-[0_16px_32px_-18px_rgba(30,80,180,0.55)] transition-shadow duration-300 hover:shadow-[0_26px_50px_-16px_rgba(30,80,180,0.65)] hover:ring-2 hover:ring-[#d6b65f] lg:rounded-[24px]"
      >
        {/* Image: same square frame on every card */}
        <div className="relative aspect-square w-full bg-[#0a2a63]">
          <Img
            src={c.img}
            alt={c.name}
            className="absolute inset-0 h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
          />

          <span className="absolute left-2.5 top-2.5 rounded-full border border-white/30 bg-brand-600 px-2 py-0.5 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-gold text-gold-ink backdrop-blur-md transition-colors group-hover:bg-white group-hover:bg-none group-hover:text-gold-deep sm:right-3 sm:top-3 sm:h-9 sm:w-9">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>

        {/* Caption: grows to fill so every card in a row is the same height */}
        <div className="flex flex-1 flex-col justify-center bg-[#fff] px-3.5 py-4 sm:px-4">
          <div className="mb-2 h-[2px] w-8 rounded-full bg-[#d6b86b]/70 transition-colors group-hover:bg-[#e6c778]" />
          <p className="line-clamp-2 font-serif text-[16px] font-semibold leading-[1.15] text-[#0e3a5d] sm:text-[18px]">
            {c.name}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-[#52667d] sm:text-[13px]">
            {c.desc}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

/* Last card: bold navy call-to-action that stands out from the image cards */
function ViewAllCard({ index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.06 }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <Link
        href="/products"
        className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#d6b65f]/60 bg-gradient-to-br from-[#0a2e6e] via-[#0e3a8a] to-[#06204d] p-5 text-left shadow-[0_16px_32px_-18px_rgba(30,80,180,0.7)] transition-shadow duration-300 hover:shadow-[0_26px_50px_-14px_rgba(214,182,95,0.55)] hover:ring-2 hover:ring-[#d6b65f] sm:p-6 lg:rounded-[24px]"
      >
        {/* faint molecule watermark */}
        <img
          src={MOLECULE_IMAGE}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute -bottom-6 -right-6 w-[160px] rotate-12 select-none object-contain opacity-20 transition duration-700 group-hover:rotate-[20deg] group-hover:scale-110 group-hover:opacity-30 sm:w-[200px]"
        />

        {/* gold glow */}
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#d6b65f]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

        {/* shine sweep on hover */}
        <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/10 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b65f]/50 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f0d48a] backdrop-blur-md sm:text-[11px]">
            <FlaskConical className="h-3 w-3" />
            {categories.length}+ Categories
          </span>

          <div className="mt-4 h-[2px] w-10 rounded-full bg-[#d6b86b] transition-all duration-300 group-hover:w-16" />

          <p className="mt-3 font-serif text-[24px] font-semibold leading-[1.1] text-white sm:text-[30px] lg:text-[clamp(24px,2vw,34px)]">
            View All <span className="italic text-[#e6c778]">Categories</span>
          </p>
          <p className="mt-2 text-[12.5px] leading-snug text-blue-100/80 sm:text-[14px]">
            Browse the complete catalogue of pigments, dyes &amp; chemicals.
          </p>
        </div>

        <div className="relative mt-6 flex items-center justify-between">
          <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f0d48a] sm:text-[13px]">
            Explore
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d6b65f] text-[#0a2e6e] shadow-[0_0_0_0_rgba(214,182,95,0.6)] transition duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:shadow-[0_0_0_8px_rgba(214,182,95,0.25)] sm:h-12 sm:w-12">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoriesP() {
  if (featured.length === 0) return null;

  return (
    <section id="categories" className="relative isolate overflow-hidden bg-white">
      {/* corner floating molecules */}
      <Molecule className="-right-8 -top-6 w-[120px] sm:w-[230px] lg:w-[300px]" delay={0} rotate={8} />
      <Molecule className="-left-10 top-[52%] hidden w-[130px] lg:block" delay={1} rotate={-20} blur={1.5} opacity={0.85} flip />
      <Molecule className="-bottom-8 -right-6 hidden w-[200px] lg:block" delay={2} rotate={160} blur={1} opacity={0.8} />

      <div className="relative mx-auto max-w-[1840px] px-5 pb-12 pt-8 sm:px-[5%] sm:pb-14 sm:pt-10 lg:px-[5.5%] lg:pt-[3%]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 grid items-end gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]">
                <FlaskConical className="h-4 w-4 text-[#c8921f]" />
                Our Categories
              </span>
              <span className="hidden h-px w-24 bg-brand-700 sm:block" />
            </div>

            <h2 className="mt-5 font-serif text-[28px] font-semibold leading-[1.15] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[42px] sm:leading-[1.1] lg:text-[clamp(34px,3.4vw,56px)]">
              <span className="block lg:whitespace-nowrap">Pigments, Dyes &amp; Chemical Powders</span>
              <em className="block font-medium italic text-[#c8921f] lg:whitespace-nowrap">for Every Industry</em>
            </h2>
          </div>

          <div className="lg:pb-2">
            <div className="flex w-full items-center justify-start gap-5 sm:justify-end">
              <span className="hidden h-px flex-1 bg-[#d6b86b]/80 md:block" />
              <motion.div whileHover={{ scale: 1.04 }} className="shrink-0">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-3 rounded-full border border-[#d3b76e] bg-gold py-1.5 pl-5 pr-1.5 text-[14px] font-semibold text-gold-ink shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:brightness-105 sm:gap-4 sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px]"
                >
                  Explore All Categories
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gold-deep sm:h-10 sm:w-10">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:grid-cols-3 sm:gap-5 lg:mt-12 lg:grid-cols-5 lg:gap-6">
          {featured.map((c, i) => (
            <CategoryCard key={c.slug} c={c} index={i} />
          ))}
          <ViewAllCard index={featured.length} />
        </div>
      </div>
    </section>
  );
}