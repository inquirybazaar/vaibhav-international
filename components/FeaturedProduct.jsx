"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Atom, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Img from "@/components/ui/Img";
import { featuredProducts, formatPrice } from "@/lib/products";

const cats = featuredProducts.map((p) => ({
  id: p.slug,
  title: p.name,
  desc: p.price
    ? `${formatPrice(p.price)} / ${p.priceUnit} · ${p.categoryLabel}`
    : p.categoryLabel,
  icon: Atom,
  img: p.images,
  href: `/products/${p.slug}`,
}));

const SWIPE_PX = 60; // drag distance that moves one card (desktop)
const FOOTER = 96; // info panel height (px)
const LIFT = 12; // how far the active card rises (px)
const CARD_W = 32; // card width, % of the slider
const GAP = 2; // space between cards, %
const VISIBLE = 3;
const DESKTOP_QUERY = "(min-width: 1024px)";

function Molecule({ className = "", flip = false }) {
  const nodes = [
    [40, 40, 16],
    [120, 80, 22],
    [190, 36, 14],
    [250, 100, 26],
    [330, 60, 18],
    [380, 140, 12],
  ];
  return (
    <svg
      viewBox="0 0 420 180"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mol" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#bcdcf5" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5aa3d9" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <g stroke="#8fbbe0" strokeWidth="5" strokeLinecap="round" opacity="0.8">
        {nodes.slice(0, -1).map((a, i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={nodes[i + 1][0]} y2={nodes[i + 1][1]} />
        ))}
      </g>
      {nodes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="url(#mol)" />
      ))}
    </svg>
  );
}

function CatCard({ c, active = false }) {
  const Icon = c.icon;

  return (
    <Link
      href={c.href}
      aria-label={c.title}
      draggable={false}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-[22px] border-2 bg-white transition-all duration-500 ${
        active
          ? "border-[#d8b568] shadow-[0_26px_44px_-22px_rgba(14,58,93,0.6)]"
          : "border-[#dce6f2] shadow-[0_14px_30px_-22px_rgba(14,58,93,0.45)] hover:border-[#8fbbe0]"
      }`}
    >
      <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-white">
        <Img
          src={c.img}
          alt={c.title}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      <div
        style={{ height: FOOTER }}
        className={`flex shrink-0 items-center gap-2.5 px-3 transition-colors duration-500 sm:px-3.5 ${
          active ? "bg-gold" : "bg-[#eef6fd]"
        }`}
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            active ? "bg-white text-gold-deep" : "bg-white text-[#1a68a0]"
          }`}
        >
          <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} />
        </span>

        <div className="min-w-0 flex-1">
          <p
            className={`line-clamp-2 text-[14.5px] font-semibold leading-[1.2] ${
              active ? "text-gold-ink" : "text-[#0e3a5d]"
            }`}
          >
            {c.title}
          </p>
          <p
            className={`mt-1 line-clamp-2 text-[12px] leading-[1.35] ${
              active ? "text-gold-ink/80" : "text-[#52667d]"
            }`}
          >
            {c.desc}
          </p>
        </div>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${
            active ? "bg-white text-gold-deep" : "bg-gold text-gold-ink"
          }`}
        >
          <ArrowRight className="h-[17px] w-[17px]" strokeWidth={1.8} />
        </span>
      </div>
    </Link>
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

  const cardH = Math.round((stageW * CARD_W) / 100) + FOOTER;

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
    <section id="categories" className="relative overflow-hidden bg-white py-10 sm:py-12 lg:py-14">
      {/* soft background shapes */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[320px] w-[320px] rounded-full opacity-50 blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{ background: "radial-gradient(circle, #e1effb 0%, rgba(225,239,251,0) 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-52 right-0 h-[420px] w-[620px] rounded-[50%] opacity-60 blur-2xl"
        style={{ background: "radial-gradient(ellipse, #d6eafa 0%, rgba(214,234,250,0) 70%)" }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[320px] w-[520px] rounded-[50%] opacity-50 blur-2xl"
        style={{ background: "radial-gradient(ellipse, #ecf5fd 0%, rgba(236,245,253,0) 70%)" }}
      />
      <Molecule className="pointer-events-none absolute -top-2 right-[-30px] hidden w-[420px] opacity-50 lg:block" flip />
      <Molecule className="pointer-events-none absolute -bottom-4 -left-16 hidden w-[300px] opacity-40 lg:block" />

      <div className="relative mx-auto grid max-w-[1760px] items-center gap-8 px-5 sm:px-[5%] lg:grid-cols-[22%_1fr] lg:gap-4 lg:px-[2%] lg:py-[2%]">
        {/* ---------------- heading ---------------- */}
        <Reveal direction="left" className="lg:pl-2">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-brand-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0e3a5d] sm:px-4 sm:py-2 sm:text-[12px] sm:tracking-[0.22em]">
            <span className="h-2 w-2 rounded-full bg-brand-700" />
            Featured Products
          </span>

          <h2
            className="mt-5 text-[30px] leading-[1.1] text-black-800 sm:mt-8 sm:text-[44px] sm:leading-[1.05] lg:mb-10 lg:text-[clamp(30px,2.5vw,42px)]"
            style={{ fontWeight: 500 }}
          >
            Premium Titanium
            <br />
            Dioxide Grades
            <br />
            <span className="italic text-brand-700" style={{ fontWeight: 600, fontSize: "1.12em" }}>
              for Every Need
            </span>
          </h2>

          <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.6] text-[#52667d] sm:text-[15px] sm:leading-[1.65] lg:max-w-[320px]">
            Top rutile and anatase TiO2 grades from Kronos, Tronox, Venator, DuPont and more – for paints, plastics, inks and masterbatch.
          </p>

          <Link
            href="/products?category=titanium-dioxide"
            className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-full bg-gold py-1.5 pl-5 pr-1.5 text-[13.5px] font-medium text-gold-ink shadow-[0_16px_30px_-12px_rgba(14,58,93,0.65)] transition hover:shadow-[0_20px_34px_-12px_rgba(14,58,93,0.75)] sm:pl-6 sm:text-[14px]"
          >
            View All Products
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-deep transition group-hover:translate-x-0.5">
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
          </Link>
        </Reveal>

        {/* ---------------- slider ---------------- */}
        <Reveal direction="right" duration={0.9} className="min-w-0">
          {/* desktop */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              ref={stageRef}
              className="relative cursor-grab select-none active:cursor-grabbing [&_*]:active:cursor-grabbing"
              style={{ height: cardH + LIFT * 2, width: "calc(100% - 64px)", touchAction: "pan-y" }}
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
                // the card that just left waits off-stage on the left
                const slot = pos === n - 1 ? -1 : Math.min(pos, VISIBLE);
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
                      height: cardH,
                      pointerEvents: visible ? "auto" : "none",
                    }}
                  >
                    <CatCard c={c} active={pos === 0} />
                  </motion.div>
                );
              })}
            </div>

            <button
              aria-label="Next product"
              onClick={() => go(1)}
              className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-gold-deep shadow-[0_12px_28px_-10px_rgba(14,58,93,0.4)] transition hover:scale-105 hover:bg-gold hover:text-gold-ink"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>

            <div className="mt-3 flex items-center justify-center gap-2.5">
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
                  // no shadow on mobile: the scroll row would clip it into a hard line
                  className="w-[76vw] max-w-[300px] shrink-0 snap-center sm:w-[300px] [&>a]:!shadow-none"
                >
                  <CatCard c={c} active={i === active} />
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
      </div>
    </section>
  );
}