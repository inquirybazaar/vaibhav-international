"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  FlaskConical,
  Droplet,
  Footprints,
  Layers,
  PaintRoller,
  Recycle,
  Shirt,
} from "lucide-react";

const INDUSTRIES = [
  {
    no: "01",
    title: "Paints & Coatings",
    desc: "Opacity, brightness and durability for decorative, industrial and protective coatings.",
    chip: "Titanium Dioxide",
    icon: PaintRoller,
    image: "/industries/paints-coatings_.png",
    arc: "light",
    href: "#products",
  },
  {
    no: "02",
    title: "Plastics",
    desc: "Colour and masterbatch solutions for films, moulded parts, pipes and packaging.",
    chip: "Titanium Dioxide",
    icon: Recycle,
    image: "/industries/plastics_n.png",
    arc: "blue",
    href: "#products",
  },
  {
    no: "03",
    title: "Printing Inks",
    desc: "Consistent shade and colour strength for packaging, offset, flexo and gravure inks.",
    chip: "Titanium Dioxide",
    icon: Droplet,
    image: "/industries/printing-inks_v.png",
    arc: "light",
    href: "#products",
  },
  {
    no: "04",
    title: "Paper & Laminates",
    desc: "Whiteness and opacity for decor paper, coated paper and high-pressure laminates.",
    chip: "Titanium Dioxide",
    icon: Layers,
    image: "/industries/paper-laminates_v.png",
    arc: "light",
    href: "#products",
  },
  {
    no: "05",
    title: "Textile Industry",
    desc: "Bright, high-yield shades for dyeing acrylic fibres and other textile processes.",
    chip: "Titanium Dioxide",
    icon: Shirt,
    image: "/industries/textile_v.png",
    arc: "blue",
    href: "#products",
  },
  {
    no: "06",
    title: "Rubber & Footwear",
    desc: "Durable colour and reinforcement for soles, tyres, hoses and moulded rubber goods.",
    chip: "Titanium Dioxide",
    icon: Footprints,
    image: "/industries/rubber-footwear.png",
    arc: "light",
    href: "#products",
  },
];

const ARC = {
  light: "bg-gradient-to-br from-[#e3edfa] via-[#d3e3f7] to-[#bcd3f1]",
  blue: "bg-gradient-to-br from-[#2a6fe0] via-[#1b56c4] to-[#0f3d96]",
};

function IndustryCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className="group relative h-[300px] overflow-hidden rounded-[28px] border-[3px] border-white bg-gradient-to-br from-white via-[#f7faff] to-[#e9f1fc] shadow-[0_14px_34px_-14px_rgba(30,80,180,0.45),0_0_0_1px_rgba(190,210,240,0.8)]"
    >
      {/* backdrop arc behind the image */}
      <div
        aria-hidden
        className={`absolute -right-[18%] -top-[14%] h-[135%] w-[62%] rounded-[50%] ${ARC[item.arc]}`}
      />

      {/* your custom image */}
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute bottom-6 -right-10 top-[40px] z-[10] h-full w-[62%] object-contain object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}

      {/* gold bottom bar with rising curve */}
      <svg
        aria-hidden
        viewBox="0 0 436 110"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 z-[2] h-[110px] w-full"
      >
        <defs>
          <linearGradient id={`bar-${item.no}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e6c75a" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#f2e08f" />
          </linearGradient>
        </defs>
        <path
          d="M0 58 H125 C175 58 197 42 215 16 C224 3 235 -2 247 -6 C247 40 255 85 285 110 H0 Z"
          fill={`url(#bar-${item.no})`}
        />
      </svg>

      {/* text column */}
      <div className="relative z-[3] w-[62%] px-7 pt-6">
        <div className="flex flex-row items-center gap-3">
          <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[18px] bg-gradient-to-br from-[#2269dc] to-[#0a3a96] text-white shadow-[0_10px_22px_-8px_rgba(10,58,150,0.7)]">
            <Icon className="h-[34px] w-[34px]" strokeWidth={1.8} />
          </span>

          <span className="inline-flex whitespace-nowrap rounded-full bg-[#cfe0f7] px-4 py-1.5 text-[13.5px] font-semibold text-[#123a80]">
            {item.chip}
          </span>
        </div>

        <h3 className="mt-3.5 whitespace-nowrap text-[26px] font-extrabold leading-tight tracking-tight text-[#0b1f4d]">
          {item.title}
        </h3>
        <p className="mt-1.5 max-w-[240px] text-[14.5px] font-medium leading-[1.35] text-[#33405a]">
          {item.desc}
        </p>
      </div>

      {/* number */}
      <span className="absolute left-[56%] top-3 z-[3] select-none text-[42px] font-extrabold leading-none tracking-tight text-[#b4cbee]">
        {item.no}
      </span>

      {/* explore link */}
      <a
        href={item.href}
        className="absolute bottom-0 left-0 z-[4] flex h-[52px] items-center gap-5 pl-7 text-[16px] font-semibold text-[#14161c]"
      >
        Explore Products
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#14161c] text-white transition-transform group-hover:translate-x-1">
          <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.4} />
        </span>
      </a>
    </motion.article>
  );
}

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#e9f1fc] via-[#f6f9fe] to-[#eaf2fc]"
    >
      {/* soft left swoosh */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[30%] top-[6%] -z-10 h-[80%] w-[70%] rounded-[50%] bg-white/45"
      />
      {/* bottom-right blue + gold swoosh */}
      <svg
        aria-hidden
        viewBox="0 0 800 170"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[120px] w-[60%] sm:h-[150px]"
      >
        <defs>
          <linearGradient id="ind-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e6c75a" stopOpacity="0" />
            <stop offset="0.4" stopColor="#d4af37" />
            <stop offset="1" stopColor="#f2e08f" />
          </linearGradient>
          <linearGradient id="ind-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0a3f9e" stopOpacity="0" />
            <stop offset="0.5" stopColor="#0a3f9e" />
            <stop offset="1" stopColor="#0b2f78" />
          </linearGradient>
        </defs>
        <path d="M0 170 C330 165 650 120 800 18 V170 Z" fill="url(#ind-blue)" />
        <path
          d="M0 170 C330 165 650 120 800 18"
          fill="none"
          stroke="url(#ind-gold)"
          strokeWidth="5"
        />
      </svg>

      <div className="mx-auto max-w-[1840px] px-5 pb-28 pt-10 sm:px-[4%] sm:pb-32 lg:px-[3%]">
        {/* ---------- heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[900px] text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-[2px] w-14 bg-gradient-to-r from-transparent to-[#d4af37] sm:block" />
            <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#b9cdea] bg-[#dfeafb] px-5 py-2.5 text-[18px] font-bold text-[#0b1f4d] shadow-[0_6px_16px_-8px_rgba(30,80,180,0.5)] sm:px-6 sm:text-[20px]">
              <FlaskConical className="h-[22px] w-[22px]" strokeWidth={1.8} />
              Industries We Serve
            </span>
            <span className="hidden h-[2px] w-14 bg-gradient-to-l from-transparent to-[#d4af37] sm:block" />
          </div>

          <h2 className="mt-7 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight text-[#0b1f5c] sm:text-[52px] lg:text-[clamp(44px,4.4vw,68px)]">
            Trusted Colour &amp;{" "}
            <span className="bg-gradient-to-b from-[#f2e08f] via-[#d4af37] to-[#e6c75a] bg-clip-text text-transparent [filter:drop-shadow(0_2px_1px_rgba(110,90,10,0.25))]">
              Chemical Supply
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[720px] text-[15px] font-medium leading-[1.55] text-[#33405a] sm:text-[18px]">
            From coatings and plastics to textiles and footwear, we supply the pigments, dyes and
            chemical powders that manufacturers rely on every day.
          </p>
        </motion.div>

        {/* ---------- cards ---------- */}
        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {INDUSTRIES.map((item, i) => (
            <IndustryCard key={item.no} item={item} index={i} />
          ))}
        </div>

        {/* ---------- browse all ---------- */}
        <div className="mt-14 flex items-center justify-center gap-5 sm:mt-16">
          <span className="hidden h-[3px] w-[130px] bg-gradient-to-r from-transparent to-[#1d4ed8] sm:block" />
          <a
            href="#products"
            className="group inline-flex items-center gap-6 rounded-full border border-[#e3c964] bg-gradient-to-b from-[#f5e49a] via-[#d4af37] to-[#e6c75a] py-2 pl-10 pr-2.5 text-[20px] font-extrabold text-[#14161c] shadow-[0_14px_30px_-10px_rgba(150,125,20,0.5),inset_0_1px_0_rgba(255,255,255,0.6)] transition hover:brightness-105 sm:text-[26px]"
          >
            Browse All Products
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#14161c] shadow-md transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-6 w-6" strokeWidth={2.6} />
            </span>
          </a>
          <span className="hidden h-[3px] w-[130px] bg-gradient-to-l from-transparent to-[#1d4ed8] sm:block" />
        </div>
      </div>
    </section>
  );
}