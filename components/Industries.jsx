"use client";

import Link from "next/link";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import {
  ArrowRight,
  Boxes,
  FileStack,
  Footprints,
  Factory,
  PaintBucket,
  Printer,
  Shirt,
} from "lucide-react";
import Img from "@/components/ui/Img";
import { categoryById, categoryCoverImages } from "@/lib/products";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";

const industries = [
  {
    slug: "paints-coatings",
    name: "Paints & Coatings",
    desc: "Opacity, brightness and durability for decorative, industrial and protective coatings.",
    categories: ["titanium-dioxide", "pigment-powder", "oxide-powder", "carbon-black"],
    icon: PaintBucket,
    image: null,
  },
  {
    slug: "plastics",
    name: "Plastics",
    desc: "Colour and masterbatch solutions for films, moulded parts, pipes and packaging.",
    categories: ["titanium-dioxide", "pigment-powder", "carbon-black", "solvent-dyes"],
    icon: Boxes,
    image: null,
  },
  {
    slug: "printing-inks",
    name: "Printing Inks",
    desc: "Consistent shade and colour strength for packaging, offset, flexo and gravure inks.",
    categories: ["pigment-powder", "carbon-black", "titanium-dioxide", "anatase-titanium"],
    icon: Printer,
    image: null,
  },
  {
    slug: "paper-laminates",
    name: "Paper & Laminates",
    desc: "Whiteness and opacity for decor paper, coated paper and high-pressure laminates.",
    categories: ["titanium-dioxide", "anatase-titanium"],
    icon: FileStack,
    image: null,
  },
  {
    slug: "textile",
    name: "Textile Industry",
    desc: "Bright, high-yield shades for dyeing acrylic fibres and other textile processes.",
    categories: ["cationic-dyes"],
    icon: Shirt,
    image: null,
  },
  {
    slug: "rubber-footwear",
    name: "Rubber & Footwear",
    desc: "Durable colour and reinforcement for soles, tyres, hoses and moulded rubber goods.",
    categories: ["carbon-black", "oxide-powder", "anatase-titanium"],
    icon: Footprints,
    image: null,
  },
].map((it) => {
  const valid = it.categories.filter((id) => categoryById[id]);
  // custom image first, otherwise the first category that has a product photo
  const fallback =
    valid.map((id) => categoryCoverImages(id)).find((imgs) => imgs && imgs.length) || [];
  return {
    ...it,
    // drop any id that is missing from lib/products so a rename never breaks the page
    chips: valid.map((id) => ({ id, label: categoryById[id].label })),
    bg: it.image ? [it.image, ...fallback] : fallback,
  };
});

function CardBody({ item, index }) {
  const Icon = item.icon;
  const primary = item.chips[0]?.id;
  const href = primary ? `/products?category=${primary}` : "/products";

  return (
    <div className="group relative isolate flex h-full min-h-[340px] flex-col overflow-hidden rounded-[24px] border border-[#dbe6f5] bg-[#0a2e6e] p-5 shadow-[0_16px_32px_-20px_rgba(30,80,180,0.5)] transition duration-500 hover:-translate-y-1 hover:border-[#d6b65f] hover:shadow-[0_26px_44px_-18px_rgba(30,80,180,0.6)] sm:min-h-[380px] sm:p-6">
      {/* ---- background image + colour overlay (sit behind all content) ---- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {item.bg.length > 0 && (
          <Img
            src={item.bg}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        {/* darkening gradient keeps the text readable on any photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e6e] via-[#0a2e6e]/75 to-[#0a2e6e]/30 transition-opacity duration-500" />
        {/* gold tint on hover */}
        <div className="absolute inset-0 bg-[#d6b65f]/0 mix-blend-soft-light transition duration-500 group-hover:bg-[#d6b65f]/25" />
      </div>

      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm transition duration-500 group-hover:bg-[#d6b65f] group-hover:text-[#0a2e6e] sm:h-16 sm:w-16">
          <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.5} />
        </span>
        <span className="font-serif text-[30px] font-semibold leading-none text-white/30 sm:text-[36px]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* push the text block to the lower part of the card so the image shows on top */}
      <div className="mt-auto pt-16">
        <h3 className="font-serif text-[21px] font-semibold leading-[1.15] text-white sm:text-[23px]">
          {/* stretched link: the whole card is clickable, chips sit above it.
              (h3 must NOT be `relative`, otherwise the ::after only covers the heading) */}
          <Link
            href={href}
            className="after:absolute after:inset-0 after:z-10 after:content-['']"
          >
            {item.name}
          </Link>
        </h3>
        <div className="mt-3 h-[2px] w-10 rounded-full bg-[#d6b86b] transition-all duration-500 group-hover:w-16" />

        <p className="mt-3 text-[14.5px] leading-[1.6] text-white/85">{item.desc}</p>

        <div className="relative z-20 mt-4 flex flex-wrap gap-2">
          {item.chips.map((chip) => (
            <Link
              key={chip.id}
              href={`/products?category=${chip.id}`}
              className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-sm transition hover:border-[#d6b65f] hover:bg-[#d6b65f] hover:text-[#0a2e6e]"
            >
              {chip.label}
            </Link>
          ))}
        </div>

        <div className="pointer-events-none flex items-center justify-between pt-6">
          <span className="text-[14px] font-semibold text-white">Explore products</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0a2e6e] transition duration-300 group-hover:translate-x-1 group-hover:bg-[#d6b65f]">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* Grid card (tablet / desktop) — animates in on scroll */
function IndustryCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className="h-full"
    >
      <CardBody item={item} index={index} />
    </motion.div>
  );
}

/* Mobile slider: cards auto-advance and can also be swiped by hand */
function IndustrySlider() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55 }}
      className="-mx-4 sm:hidden"
      style={{
        "--swiper-pagination-color": "#c28d3b",
        "--swiper-pagination-bullet-inactive-color": "#e6cf9a",
        "--swiper-pagination-bullet-inactive-opacity": "1",
        "--swiper-pagination-bullet-horizontal-gap": "4px",
      }}
    >
      <Swiper
        modules={[Autoplay, FreeMode, Pagination]}
        slidesPerView={1.15}
        spaceBetween={14}
        slidesOffsetBefore={16}
        slidesOffsetAfter={16}
        speed={700}
        rewind // after the last card, glide back to the first
        autoplay={
          reduceMotion
            ? false
            : {
                delay: 3200,
                disableOnInteraction: false, // resume after the user swipes
                pauseOnMouseEnter: true,
              }
        }
        freeMode={{ enabled: true, sticky: true, momentumRatio: 0.6 }}
        grabCursor
        pagination={{ el: ".industries-pagination", clickable: true }}
        breakpoints={{ 480: { slidesPerView: 1.4 } }}
        className="!pb-6 !pt-1"
      >
        {industries.map((item, i) => (
          <SwiperSlide key={item.slug} className="!h-auto">
            <CardBody item={item} index={i} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="industries-pagination mt-1 flex justify-center" />
    </motion.div>
  );
}

export default function Industries() {
  return (
    <section id="industries" className="relative isolate overflow-hidden bg-[#f6faff]">
      {/* background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[320px] w-[320px] rounded-full opacity-60 blur-3xl sm:h-[460px] sm:w-[460px]"
        style={{ background: "radial-gradient(circle, #dcecfa 0%, rgba(220,236,250,0) 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 h-[360px] w-[520px] rounded-[50%] opacity-60 blur-3xl"
        style={{ background: "radial-gradient(ellipse, #e4eefb 0%, rgba(228,238,251,0) 70%)" }}
      />

      <div className="relative mx-auto max-w-[1760px] px-4 py-12 sm:px-[5%] sm:py-16 lg:px-[5.5%] lg:py-20">
        {/* ---------- heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[760px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm sm:px-4 sm:py-2 sm:text-[13px]">
            <Factory className="h-4 w-4 text-[#c8921f]" />
            Industries We Serve
          </span>

        <h2 className="mt-4 text-[24px] font-semibold leading-[1.2] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] sm:leading-[1.1] lg:text-[clamp(34px,3.2vw,52px)]">
  <span className="block sm:whitespace-nowrap">
    Trusted Colour &amp; Chemical Supply
  </span>
  
</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] leading-[1.65] text-[#52667d] sm:text-[16px]">
            From coatings and plastics to textiles and footwear, we supply the pigments, dyes and
            chemical powders that manufacturers rely on every day.
          </p>
        </motion.div>

        {/* ---------- cards: slider on mobile ---------- */}
        <div className="mt-8 sm:hidden">
          <IndustrySlider />
        </div>

        {/* ---------- cards: grid from sm up ---------- */}
        <div className="mt-12 hidden grid-cols-2 gap-5 sm:grid lg:grid-cols-3 lg:gap-6">
          {industries.map((item, i) => (
            <IndustryCard key={item.slug} item={item} index={i} />
          ))}
        </div>

        {/* ---------- CTA ---------- */}
        <div className="mt-8 flex justify-center sm:mt-12">
          <Link
            href="/products"
            className="group inline-flex w-full items-center justify-between gap-4 rounded-full border border-[#d3b76e] bg-gold py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold text-gold-ink shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:brightness-105 sm:w-auto sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px]"
          >
            Browse All Products
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-deep transition group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}