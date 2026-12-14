"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import ProductMedia from "./ProductMedia";
import QuoteModal from "@/components/ui/QuoteModal";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const hasPrice = typeof product.price === "number";

  return (
    <>
      <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#dce6f2] bg-white shadow-[0_8px_26px_rgba(20,75,150,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8d2f7] hover:shadow-[0_22px_44px_rgba(20,75,150,0.16)]">
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[1/1] overflow-hidden bg-white"
          aria-label={product.name}
        >
          <ProductMedia
            product={product}
            object="cover"
            className="transition duration-500 group-hover:scale-105"
          />
          <span className="absolute right-3 top-3 rounded-full border border-[#cfe0fa] bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#154f7b] backdrop-blur">
            {product.categoryLabel}
          </span>
        </Link>

        <div className="flex flex-1 flex-col border-t border-[#eef3fa] p-3 sm:p-5">
          <h3 className="line-clamp-2 min-h-[2.6em] text-[14px] font-extrabold leading-[1.3] tracking-[-0.01em] text-[#101d3d] sm:text-[15px]">
            <Link href={`/products/${product.slug}`} className="hover:text-[#154f7b]">
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 text-[13px] font-bold text-[#0c2452]">
            {hasPrice ? (
              <>
                {formatPrice(product.price)}
                <span className="font-semibold text-[#8794aa]"> / {product.priceUnit}</span>
              </>
            ) : (
              <span className="font-semibold text-[#687792]">Price on request</span>
            )}
          </p>

          {/* Stacked on mobile, side by side from sm up */}
          <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row sm:items-center">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex min-h-[40px] w-full min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-gold px-3 text-[12px] font-bold text-gold-ink transition-colors hover:brightness-105 sm:flex-1"
            >
              View details <ArrowRight size={14} className="shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              aria-label={`Get a quote for ${product.name}`}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-gold bg-white px-3 text-[12px] font-bold text-gold-deep transition-all hover:border-gold-bright hover:bg-gold-soft sm:w-auto"
            >
              <MessageCircle size={14} className="shrink-0" /> Quote
            </button>
          </div>
        </div>
      </article>

      {/* Outside the <article>: its hover transform would break position: fixed */}
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}