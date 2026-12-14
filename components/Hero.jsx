"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import QuoteModal from "@/components/ui/QuoteModal";

export default function Hero() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] items-center justify-center overflow-hidden pt-[72px] lg:h-[700px] lg:pt-[104px]"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src="/Corporate_video_for_supplier_c456e373.mp4" type="video/mp4" />
      </video>

      {/* Soft centered overlay so the text stays readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(234,245,255,.92) 0%, rgba(234,245,255,.75) 40%, rgba(234,245,255,.25) 80%, rgba(234,245,255,0) 100%)",
        }}
      />

      {/* Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[6%] py-12 lg:px-[5.5%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto flex max-w-[940px] flex-col items-center text-center"
        >
          <h1 className="mb-8 font-serif text-[34px] font-semibold leading-[1.15] text-brand-800 sm:text-[48px] lg:text-[clamp(40px,3.9vw,58px)]">
            Titanium Dioxide Supplier in India
            <br />
            <span className="text-brand-800">Powering a Cleaner Tomorrow</span>
          </h1>

          {/* <p className="mx-auto mb-12 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-brand-900/90">
            Rutile and anatase TiO₂ from Ti-Pure, Kronos, Tronox, Venator, KMML,
            LB Group and more. Over 50 grades with prices listed, packed in 25 kg
            bags and shipped by road to every state.
          </p> */}

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="btn-primary !rounded-full !px-8 !py-4 !text-[17px]"
            >
              Explore Our Products <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="btn-primary !rounded-full !px-8 !py-4 !text-[17px]"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  );
}