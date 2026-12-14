"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "Where can I buy titanium dioxide in India?",
    a: "You can buy titanium dioxide from Vaibhav International, a trusted supplier based in New Delhi. We supply both rutile and anatase grades and deliver across India.",
    img: "/images/hero_1.webp",
  },
  {
    q: "How much is titanium dioxide per kg in India?",
    a: "Titanium dioxide prices vary by grade, quantity and current market conditions. Share your required grade and quantity with us for the latest competitive pricing.",
    img: "/images/why.webp",
  },
  {
    q: "Who manufactures titanium dioxide in India?",
    a: "Key manufacturers in India include KMML and Travancore Titanium Products. We supply both Indian-origin and imported grades from leading global producers.",
    img: "/all_products_2.webp",
  },
  // {
  //   q: "Is Guruji Colours a titanium dioxide supplier or a manufacturer?",
  //   a: "Vaibhav International is a specialised supplier and distributor of titanium dioxide and other industrial raw materials. We are not a manufacturer.",
  //   img: "/images/fp.webp",
  // },
  // {
  //   q: "What is the difference between rutile and anatase?",
  //   a: "Rutile titanium dioxide offers higher opacity, durability and weather resistance — ideal for paints, plastics and outdoor use. Anatase is softer and commonly used for paper, textiles, rubber and delustering applications.",
  //   img: "/images/hero_1.webp",
  // },
  {
    q: "What is the minimum order quantity?",
    a: "Minimum order quantity depends on the grade and packaging. We support both trial quantities and bulk industrial orders. Tell us your requirement and we will confirm the MOQ.",
    img: "/images/why.webp",
  },
  {
    q: "Do you deliver titanium dioxide outside Delhi?",
    a: "Yes. We deliver titanium dioxide across India. Logistics are arranged according to order size and destination.",
    img: "/all_products_2.webp",
  },
  {
    q: "Can I get the TDS and COA before ordering?",
    a: "Yes. We provide Technical Data Sheets (TDS) and Certificate of Analysis (COA) on request before you place an order.",
    img: "/images/fp.webp",
  },
];

const pad = (n) => String(n).padStart(2, "0");

/* ---------------- mobile / tablet: accordion ---------------- */
function MobileAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mt-6 flex flex-col gap-2.5 lg:hidden">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div
            key={f.q}
            className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
              isOpen
                ? "border-[#d6b65f] shadow-[0_18px_36px_-16px_rgba(30,80,180,0.4)]"
                : "border-[#dbe6f5] shadow-[0_8px_24px_rgba(40,90,180,0.08)]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-3 py-2.5 pl-2.5 pr-4 text-left"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-[13px] font-semibold transition-colors ${
                  isOpen ? "bg-[#0a2e6e] text-white" : "bg-[#e3ecf9] text-[#1b4fb0]"
                }`}
              >
                {pad(i + 1)}
              </span>
              <span className="flex-1 text-[14.5px] font-semibold leading-snug text-[#0f2a5c]">
                {f.q}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-[#d6b65f] bg-[#fbf5e4] text-[#c8921f]"
                    : "border-[#dbe6f5] text-[#1b4fb0]"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-5 sm:pl-[58px] sm:pr-6">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="h-[2px] w-10 rounded-full bg-[#d6b86b]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d4a537]" />
                    </div>
                    <p className="text-[14.5px] leading-[1.7] text-[#5b6b85]">{f.a}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* contact card */}
      <div className="relative mt-4 overflow-hidden rounded-[26px] bg-[#0a2e6e] px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <div className="pointer-events-none absolute -right-14 -top-14 h-[140px] w-[140px] rounded-full border-[24px] border-white/[0.05]" />
        <div className="relative">
          <p className="font-serif text-[18px] font-semibold text-white">Still have questions?</p>
          <p className="mt-1 text-[13.5px] text-white/75">
            Our team will get back to you within 24 hours.
          </p>
        </div>
        <a
          href="/contact"
          className="group relative mt-4 inline-flex w-full items-center justify-between gap-4 rounded-full border border-[#d3b76e] bg-white py-1.5 pl-5 pr-1.5 text-[13.5px] font-semibold text-[#0a2e6e] sm:mt-0 sm:w-auto"
        >
          Contact Us
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a2e6e] text-white transition-transform group-hover:translate-x-1">
            <ArrowRight size={16} />
          </span>
        </a>
      </div>
    </div>
  );
}

export default function Faq() {
  const [idx, setIdx] = useState(0);
  const sectionRef = useRef(null);
  const total = faqs.length;
  const go = (d) => setIdx((i) => (i + d + total) % total);
  const current = faqs[idx];

  // progress 0 → 1 while scrolling through the tall wrapper
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // scroll-driven only on desktop (where the section is pinned)
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    setIdx(Math.min(total - 1, Math.max(0, Math.floor(v * total))));
  });

  return (
    <section ref={sectionRef} id="faq" className="relative lg:h-[400vh]">
      <div className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:py-4">
        <div className="pointer-events-none absolute -left-44 -top-44 -z-10 h-[300px] w-[300px] rounded-full border-[44px] border-[#e6eef9]/70 sm:h-[440px] sm:w-[440px] sm:border-[60px]" />
        <div className="pointer-events-none absolute -bottom-56 -right-44 -z-10 h-[360px] w-[360px] rounded-full border-[50px] border-[#e4edf8]/80 sm:h-[520px] sm:w-[520px] sm:border-[70px]" />

        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-[5%]">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
            <Reveal direction="left">
              <div className="text-center lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.17em] text-[#1b3f8b]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d4a537]" />
                  FAQ
                </span>

                <h2 className="mt-4 font-serif text-[30px] font-semibold leading-[1.1] tracking-tight text-[#0f2a5c] sm:text-[38px]">
                  Got <em className="font-medium italic text-[#c8921f]">Questions?</em>
                </h2>

                <p className="mx-auto mt-3 max-w-[400px] text-[14.5px] leading-relaxed text-[#5b6b85] sm:mt-4 sm:text-[15px] lg:mx-0">
                  Find quick answers to your most common queries.
                </p>
              </div>

              {/* mobile / tablet */}
              <MobileAccordion />

              {/* desktop question list */}
              <div className="mt-5 hidden flex-col gap-2 lg:flex">
                {faqs.map((f, i) => {
                  const isActive = i === idx;
                  return (
                    <button
                      key={f.q}
                      onClick={() => setIdx(i)}
                      className={`group relative flex items-center gap-4 overflow-hidden rounded-full border py-2 pl-2.5 pr-5 text-left transition-all duration-300 ${
                        isActive
                          ? "translate-x-2 border-[#d6b65f] bg-[#0a2e6e] text-white shadow-[0_15px_35px_rgba(30,80,180,0.3)]"
                          : "border-[#dbe6f5] bg-white text-[#0f2a5c] shadow-[0_8px_24px_rgba(40,90,180,0.10)] hover:border-[#aac3e6] hover:shadow-[0_12px_28px_rgba(40,90,180,0.18)]"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-[13px] font-semibold transition-colors ${
                          isActive ? "bg-white text-[#0a2e6e]" : "bg-[#e3ecf9] text-[#1b4fb0]"
                        }`}
                      >
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1 text-[15px] font-semibold leading-snug">{f.q}</span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all ${
                          isActive
                            ? "text-[#e6c778]"
                            : "text-[#1b4fb0] opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* RIGHT: big answer panel — desktop only */}
            <div className="hidden lg:block">
              <Reveal direction="right" duration={0.9}>
                <div className="relative mt-16 flex h-[540px] flex-col overflow-hidden rounded-[36px] border border-[#dbe6f5] bg-white shadow-[0_26px_60px_-20px_rgba(30,80,180,0.45)]">
                  {/* answer area */}
                  <div className="relative flex flex-1 flex-col px-10 pb-7 pt-9">
                    {/* image circle */}
                    <div
                      className="pointer-events-none absolute -right-10 -top-10 h-[170px] w-[170px] overflow-hidden rounded-full border-[5px] border-[#d6b65f]/60 shadow-[0_0_0_18px_rgba(230,238,249,0.7)]"
                      aria-hidden="true"
                    >
                      <AnimatePresence>
                        <motion.div
                          key={`img-${idx}`}
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url('${current.img}')` }}
                          initial={{ opacity: 0, scale: 1.12 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                        />
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-[#0a2e6e]/25" />
                    </div>

                    <div className="relative flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6b65f] bg-[#fbf5e4] text-[#c8921f]">
                        <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#1b3f8b]">
                        Question {pad(idx + 1)} / {pad(total)}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -40 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="relative mt-5 flex flex-1 flex-col"
                      >
                        <h3 className="max-w-[440px] font-serif text-[28px] font-semibold leading-[1.2] text-[#0f2a5c]">
                          {current.q}
                        </h3>

                        <div className="my-4 flex items-center gap-3">
                          <div className="h-[2px] w-14 rounded-full bg-[#d6b86b]" />
                          <span className="h-2 w-2 rounded-full bg-[#d4a537]" />
                        </div>

                        <p className="max-w-[480px] text-[16px] leading-[1.7] text-[#5b6b85]">
                          {current.a}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    {/* prev / next */}
                    <div className="relative mt-auto flex items-center gap-3 pt-6">
                      <button
                        aria-label="Previous question"
                        onClick={() => go(-1)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
                      >
                        <ArrowLeft className="h-5 w-5" />
                      </button>
                      <button
                        aria-label="Next question"
                        onClick={() => go(1)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
                      >
                        <ArrowRight className="h-5 w-5" />
                      </button>

                      <div className="ml-3 h-[5px] w-[110px] overflow-hidden rounded-full bg-[#0a2e6e]/15">
                        <motion.div
                          className="h-full rounded-full bg-[#d4a537]"
                          animate={{ width: `${((idx + 1) / total) * 100}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* navy footer band */}
                  <div className="relative flex shrink-0 items-center justify-between gap-4 bg-[#0a2e6e] px-10 py-5">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-[160px] w-[160px] rounded-full border-[28px] border-white/[0.05]" />
                    <div className="relative">
                      <p className="font-serif text-[18px] font-semibold text-white">
                        Still have questions?
                      </p>
                      <p className="mt-1 text-[13.5px] text-white/75">
                        Our team will get back to you within 24 hours.
                      </p>
                    </div>
                    <motion.a
                      href="/contact"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="group relative inline-flex items-center gap-4 rounded-full border border-[#d3b76e] bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[#0a2e6e]"
                    >
                      Contact Us
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a2e6e] text-white transition-transform group-hover:translate-x-1">
                        <ArrowRight size={16} />
                      </span>
                    </motion.a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}