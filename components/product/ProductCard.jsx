"use client";

import { useId } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import ProductMedia from "./ProductMedia";

const TAB_TONES = {
  gold: "text-[#10224a]",
  blue: "text-white",
};

const SHAPE =
  "M0,0.04 C0,0.015 0.02,0.004 0.05,0.004 C0.20,0.012 0.36,0.034 0.50,0.056 " +
  "C0.51,0.02 0.52,0 0.56,0 L0.93,0 C0.965,0 0.975,0.012 0.98,0.04 " +
  "C0.985,0.075 0.99,0.09 1,0.105 L1,0.965 C1,0.985 0.985,1 0.965,1 " +
  "L0.035,1 C0.015,1 0,0.985 0,0.965 Z";

const INNER_SHAPE =
  "M0,0.04 C0,0.015 0.02,0.004 0.05,0.004 C0.20,0.012 0.36,0.034 0.50,0.056 " +
  "C0.70,0.078 0.90,0.086 1,0.105 L1,0.965 C1,0.985 0.985,1 0.965,1 " +
  "L0.035,1 C0.015,1 0,0.985 0,0.965 Z";

function DotsIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor" aria-hidden="true">
      {[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />))}
    </svg>
  );
}

export default function ProductCard({ product, featured = false, lightFooter = false }) {
  const dark = !lightFooter;
  const uid = useId().replace(/:/g, "");
  const clipId = `card-shape-${uid}`;
  const innerClipId = `card-inner-${uid}`;
  const href = `/products/${product.slug}`;
  const tone = TAB_TONES[product.badgeTone] ? product.badgeTone : "gold";
  const badge = product.badge || product.categoryLabel;
  const clip = { clipPath: `url(#${clipId})` };
  const innerClip = { clipPath: `url(#${innerClipId})` };
  const outlineBg =
    tone === "blue"
      ? "bg-gradient-to-br from-[#1a73d9] to-[#0b57b8]"
      : "bg-gradient-to-br from-[#ffd24a] to-[#f5b300]";

  return (
    <article className="group relative h-full min-w-0 font-sans">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={SHAPE} />
          </clipPath>
          <clipPath id={innerClipId} clipPathUnits="objectBoundingBox">
            <path d={INNER_SHAPE} />
          </clipPath>
        </defs>
      </svg>

      {/* Shadow lives on the wrapper, because clip-path would cut it off */}
      <div
        className="h-full transition-transform duration-300 group-hover:-translate-y-1"
        style={{ filter: "drop-shadow(0 14px 20px rgba(20,75,150,0.16))" }}
      >
        {/* Outline layer (gold when featured) */}
        <div
          className={`relative flex h-full flex-col ${outlineBg} ${featured ? "p-[3px]" : "p-[2px]"}`}
          style={clip}
        >
          {/* Badge label: sits on the coloured band formed by the outline layer */}
          {badge && (
            <span
              className={`absolute right-[8%] top-0 z-20 inline-flex h-9 items-center gap-1.5 text-[12px] font-extrabold ${TAB_TONES[tone]}`}
            >
              <Layers size={14} className="shrink-0" />
              {badge}
            </span>
          )}

          {/* Card surface, inset so the outline shows */}
          <div
            className="relative flex flex-1 flex-col bg-white"
            style={innerClip}
          >
            {/* Product image: full width square; the footer wave overlaps its bottom edge */}
            <div className="relative z-0 -mb-[44px] aspect-[1/1.02] w-full overflow-hidden bg-white">
              <Link href={href} className="absolute inset-0 block" tabIndex={-1} aria-hidden="true">
                <ProductMedia
                  product={product}
                  object="cover"
                  className="transition duration-500 group-hover:scale-105"
                />
              </Link>
            </div>
            <span className="sr-only">{product.name}</span>

            {/* Footer: wave + icon tile, name, grade/type, arrow */}
            <div className="relative z-10 mt-auto">
              <svg
                aria-hidden="true"
                viewBox="0 0 400 60"
                preserveAspectRatio="none"
                className={`block h-[52px] w-full ${dark ? "text-[#0b3a8c]" : "text-[#e4eefc]"}`}
              >
                <path d="M0 60 L0 44 C90 58 230 18 400 6 L400 60 Z" fill="currentColor" />
              </svg>

              <div
                className={`-mt-px flex items-center gap-3 px-4 pb-5 pt-2 sm:gap-4 sm:px-5 ${
                  dark
                    ? "bg-gradient-to-b from-[#0b3a8c] to-[#082a6b] text-white"
                    : "bg-gradient-to-b from-[#e4eefc] to-[#dbe8fb] text-[#0c2452]"
                }`}
              >
                <span
                  className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl ${
                    dark ? "bg-white/15 text-white" : "bg-white text-[#1a4fa8] shadow-[0_4px_10px_rgba(20,75,150,0.12)]"
                  }`}
                >
                  <DotsIcon />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[16px] font-bold leading-[1.2] tracking-[-0.005em] sm:text-[17px]">
                    {product.name}
                  </p>
                  <p
                    className={`mt-1 truncate text-[13px] font-medium ${
                      dark ? "text-white/80" : "text-[#5a6b8c]"
                    }`}
                  >
                    Grade : {product.grade || "TiO₂"} | Type : {product.type || "Rutile"}
                  </p>
                </div>

                <Link
                  href={href}
                  aria-label={`View ${product.name}`}
                  className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full transition-transform hover:scale-105 ${
                    dark
                      ? "bg-white text-[#0b3a8c] shadow-[0_6px_14px_rgba(0,0,0,0.25)]"
                      : "bg-gradient-to-b from-[#2a7de1] to-[#1456c4] text-white shadow-[0_6px_14px_rgba(26,98,209,0.4)]"
                  }`}
                >
                  <ArrowRight size={22} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}