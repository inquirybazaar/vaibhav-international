"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/product/ProductCard";
import { featuredProducts } from "@/lib/products";

const cats = featuredProducts.map((p) => ({
  id: p.slug,
  title: p.name,
  product: p,
}));

const SWIPE_PX = 60; // drag distance that moves one card (desktop)
const FOOTER = 102; // ProductCard height beyond its square image (px): footer + wave + outline
const IMG_RATIO = 1.02; // ProductCard image height / card width
const LIFT = 12; // how far the active card rises (px)
const VISIBLE = 4; // cards shown at once on desktop
const GAP = 2; // space between cards, %
const CARD_W = (100 - GAP * (VISIBLE - 1)) / VISIBLE; // card width, % of the slider (23.5 for 4)
const DESKTOP_QUERY = "(min-width: 1024px)";

/* Fixed values (no Math.random) so server and client render the same markup.
   [left %, top %, size px, float duration s, delay s, horizontal drift px] */
const PARTICLES = [
  [6, 18, 26, 7, 0, 14],
  [22, 62, 14, 6, 1.2, -10],
  [38, 28, 38, 9, 0.6, 18],
  [52, 74, 18, 7.5, 2.1, -14],
  [66, 14, 12, 5.5, 0.3, 10],
  [78, 52, 30, 8.5, 1.5, -18],
  [92, 30, 16, 6.5, 2.6, 12],
  [14, 88, 20, 8, 0.9, 16],
  [84, 86, 24, 9.5, 1.8, -12],
];

/* Soft, drifting "pigment powder" particles. Pure CSS gradients + framer-motion. */
function FloatingParticles({ className = "", flip = false }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {PARTICLES.map(([left, top, size, dur, delay, drift], i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            background:
              "radial-gradient(circle at 35% 30%, #ffffff 0%, #bcdcf5 45%, #5aa3d9 100%)",
            boxShadow: "0 8px 22px -6px rgba(90,163,217,0.55)",
          }}
          initial={false}
          animate={
            reduce
              ? { opacity: 0.7 }
              : {
                  y: [0, -26, 0],
                  x: [0, drift, 0],
                  scale: [1, 1.15, 1],
                  opacity: [0.55, 0.95, 0.55],
                }
          }
          transition={{
            duration: dur,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function ArrowButton({ dir, onClick }) {
  const Icon = dir < 0 ? ChevronLeft : ChevronRight;
  return (
    <button
      aria-label={dir < 0 ? "Previous product" : "Next product"}
      onClick={onClick}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-gold-deep shadow-[0_12px_28px_-10px_rgba(14,58,93,0.4)] transition hover:scale-105 hover:bg-gold hover:text-gold-ink ${
        dir < 0 ? "left-0" : "right-0"
      }`}
    >
      <Icon className="h-5 w-5" strokeWidth={2} />
    </button>
  );
}

export default function FeaturedProduct() {
  const n = cats.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stageW, setStageW] = useState(1100);

  const stageRef = useRef(null); // desktop stage
  const mobileRef = useRef(null); // mobile swipe row
  const dragX = useRef(null); // where a desktop drag started
  const wasDrag = useRef(false); // swallow the click that ends a drag

  const go = (d) => setActive((a) => (a + d + n) % n);

  /* card height follows the stage width (desktop) */
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      if (e.contentRect.width > 0) setStageW(e.contentRect.width);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  const cardH = Math.round(((stageW * CARD_W) / 100) * IMG_RATIO) + FOOTER;

  /* mobile: centre card i in the swipe row */
  const scrollToCard = (i) => {
    const el = mobileRef.current;
    const card = el?.children[i];
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  /* mobile: the card closest to the centre becomes active */
  const onMobileScroll = () => {
    const el = mobileRef.current;
    const center = el.scrollLeft + el.clientWidth / 2;
    const dists = [...el.children].map((c) =>
      Math.abs(c.offsetLeft + c.offsetWidth / 2 - center)
    );
    setActive(dists.indexOf(Math.min(...dists)));
  };

  /* autoplay: move to the next card after a delay */
  useEffect(() => {
    if (paused) return;

    const isDesktop = window.matchMedia(DESKTOP_QUERY).matches;
    const delay = isDesktop ? 4500 : 3500;

    const timer = setTimeout(() => {
      const next = (active + 1) % n;

      if (isDesktop) {
        setActive(next);
      } else {
        scrollToCard(next);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [active, paused, n]);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    dragX.current = e.clientX;
    wasDrag.current = false;
  };

  const onPointerUp = (e) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) > 10) wasDrag.current = true;
    if (Math.abs(dx) >= SWIPE_PX) go(dx < 0 ? 1 : -1);
  };

  if (n === 0) return null;

  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#eef6fd_0%,#ffffff_38%,#ffffff_100%)] py-12 sm:py-14 lg:py-16"
    >
      {/* ---------- background pattern ---------- */}
      {/* glow behind the heading */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[340px] w-[760px] max-w-[140%] -translate-x-1/2 rounded-[50%] opacity-70 blur-3xl"
        style={{ background: "radial-gradient(ellipse, #d6eafa 0%, rgba(214,234,250,0) 70%)" }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* warm accent glow bottom-right */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-24 h-[360px] w-[520px] rounded-[50%] opacity-50 blur-3xl"
        style={{ background: "radial-gradient(ellipse, #fde9bd 0%, rgba(253,233,189,0) 70%)" }}
        animate={{ x: [0, -24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* floating particles in the lower corners, clear of the heading */}
      <FloatingParticles className="pointer-events-none absolute bottom-0 left-0 hidden h-[180px] w-[320px] opacity-70 lg:block" />
      <FloatingParticles className="pointer-events-none absolute bottom-0 right-0 hidden h-[180px] w-[320px] opacity-70 lg:block" flip />

      <div className="relative flex w-full flex-col items-center px-5 sm:px-[4%] lg:px-[2%]">
        {/* ---------------- heading (centred, on top) ---------------- */}
        <Reveal direction="up" className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
          {/* badge */}
          <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-white py-1.5 pl-2 pr-4 shadow-[0_8px_20px_-10px_rgba(14,58,93,0.35)] sm:py-2 sm:pr-5">
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 sm:h-7 sm:w-7">
              <span className="absolute inset-0 rounded-full bg-gold/25 motion-safe:animate-ping" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            <span className="text-[12px] font-semibold uppercase leading-none tracking-[0.16em] text-[#0e3a5d] sm:text-[13px] sm:tracking-[0.18em]">
              Featured Products
            </span>
          </span>

          {/* exactly two lines: each line never wraps, font scales with the viewport */}
          <h2
            className="mt-5 leading-[1.12] text-black-800 sm:mt-6"
            style={{ fontWeight: 500, fontSize: "clamp(20px, 4.6vw, 54px)" }}
          >
            <span className="block whitespace-nowrap">Premium Titanium Dioxide Grades</span>
            <span
              className="block whitespace-nowrap italic text-brand-700"
              style={{ fontWeight: 600, fontSize: "1.08em" }}
            >
              for Every Need
            </span>
          </h2>

          {/* divider */}
          <div className="mt-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold sm:w-20" />
            <span className="h-2.5 w-2.5 rotate-45 bg-gold" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold sm:w-20" />
          </div>

          <p className="mt-5 max-w-[620px] text-[14.5px] leading-[1.6] text-[#52667d] sm:text-[16px] sm:leading-[1.65]">
            Top rutile and anatase TiO2 grades from Kronos, Tronox, Venator, DuPont and more – for paints, plastics, inks and masterbatch.
          </p>
        </Reveal>

        {/* ---------------- slider (full width, below) ---------------- */}
        <Reveal direction="up" duration={0.9} className="mt-10 w-full min-w-0 sm:mt-12 lg:mt-14">
          {/* desktop */}
          <div
            className="relative mx-auto hidden w-full max-w-[1560px] lg:block"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              ref={stageRef}
              className="relative mx-auto cursor-grab select-none active:cursor-grabbing [&_*]:active:cursor-grabbing"
              style={{ height: cardH + LIFT * 2, width: "calc(100% - 112px)", touchAction: "pan-y" }}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onDragStart={(e) => e.preventDefault()}
              onClickCapture={(e) => {
                if (wasDrag.current) {
                  e.preventDefault();
                  e.stopPropagation();
                  wasDrag.current = false;
                }
              }}
            >
              {cats.map((c, i) => {
                const pos = (i - active + n) % n;
                // the card that just left waits off-stage on the left, but only
                // when there is a spare card; otherwise every card stays visible
                const hasSpare = n > VISIBLE;
                const slot = hasSpare && pos === n - 1 ? -1 : Math.min(pos, VISIBLE);
                const visible = slot >= 0 && slot < VISIBLE;
                return (
                  <motion.div
                    key={c.id}
                    initial={false}
                    animate={{
                      left: `${slot * (CARD_W + GAP)}%`,
                      top: pos === 0 ? 0 : LIFT,
                      opacity: visible ? 1 : 0,
                      zIndex: visible ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 22, opacity: { duration: 0.35 } }}
                    style={{
                      position: "absolute",
                      width: `${CARD_W}%`,
                      pointerEvents: visible ? "auto" : "none",
                    }}
                  >
                    {/* the front card gets the thicker "featured" outline */}
                    <ProductCard product={c.product} featured={pos === 0} />
                  </motion.div>
                );
              })}
            </div>

            <ArrowButton dir={-1} onClick={() => go(-1)} />
            <ArrowButton dir={1} onClick={() => go(1)} />

            <div className="mt-4 flex items-center justify-center gap-2.5">
              {cats.map((c, i) => (
                <button
                  key={c.id}
                  aria-label={`Show ${c.title}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-9 bg-gold" : "w-7 bg-[#efe0bb] hover:bg-[#e0c583]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* mobile / tablet: swipe row */}
          <div className="lg:hidden">
            <div
              ref={mobileRef}
              onScroll={onMobileScroll}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
              onTouchCancel={() => setPaused(false)}
              className="relative -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth px-5 pb-4 pt-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-[5%] sm:gap-4 sm:px-[5%] sm:pt-6 [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
            >
              {cats.map((c, i) => (
                <div
                  key={c.id}
                  // no drop-shadow on mobile: the scroll row would clip it into a hard line
                  className="w-[76vw] max-w-[300px] shrink-0 snap-center sm:w-[300px] [&_article>div]:!filter-none"
                >
                  <ProductCard product={c.product} featured={i === active} />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center">
              {cats.map((c, i) => (
                <button
                  key={c.id}
                  aria-label={`Show ${c.title}`}
                  aria-current={i === active}
                  onClick={() => scrollToCard(i)}
                  className="flex h-6 items-center px-1"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-7 bg-gold" : "w-2 bg-[#efe0bb]"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ---------------- CTA (centred, under the slider) ---------------- */}
        <Reveal direction="up" className="mt-8 flex w-full justify-center sm:mt-10">
          <Link
            href="/products?category=titanium-dioxide"
            className="group inline-flex max-w-full items-center gap-3 rounded-full bg-gold py-1.5 pl-6 pr-1.5 text-[14px] font-medium text-gold-ink shadow-[0_16px_30px_-12px_rgba(14,58,93,0.65)] transition hover:shadow-[0_20px_34px_-12px_rgba(14,58,93,0.75)] sm:pl-7 sm:text-[15px]"
          >
            View All Products
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-deep transition group-hover:translate-x-0.5">
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}