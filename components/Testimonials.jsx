"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Package, Quote, Star } from "lucide-react";

const reviews = [
  { name: "Khushbu", location: "New Delhi, Delhi", rating: 5, date: "23 Sep 2026", product: "Titanium Dioxide", comment: "Excellent quality TiO2. Brightness and opacity are perfect for our coatings." },
  { name: "Pramod Patil", location: "Thane, Maharashtra", rating: 5, date: "08 Sep 2026", product: "Carbon Black Powder", comment: "Very fine powder, good dispersion. Using it regularly in our rubber compounds." },
  { name: "Chunchun", location: "Mokama, Bihar", rating: 5, date: "04 Aug 2026", product: "Gold Bronze Powder", comment: "Nice metallic finish. Colour is consistent and looks premium." },
  { name: "Jignesh Shah", location: "Hyderabad, Telangana", rating: 5, date: "20 Jul 2026", product: "Carbon Black Powder", comment: "Good quality material. Packaging was proper and delivery was on time." },
  { name: "Manoj Sathyan", location: "Thiruvananthapuram, Kerala", rating: 5, date: "10 Jul 2026", product: "Carbon Black Powder", comment: "Satisfied with the product. Works well in our ink formulations." },
  { name: "Naveen", location: "Delhi, Delhi", rating: 4, date: "09 Jul 2026", product: "Gold Powder A3 Mepco", comment: "Good product overall. Slightly less bright than expected but still usable." },
  { name: "Kashyap Sudani", location: "Jamnagar, Gujarat", rating: 5, date: "24 Jun 2026", product: "Phillips Carbon Black N660", comment: "Genuine grade. Performance is matching our previous supplies." },
  { name: "Ningthoujam Soniyananda Devi", location: "Imphal, Manipur", rating: 5, date: "02 Jun 2026", product: "Fluorescent Pigments", comment: "Bright fluorescent colours. Very happy with the result." },
  { name: "Dhruv Patel", location: "Surat, Gujarat", rating: 5, date: "22 May 2026", product: "Titanium Dioxide", comment: "High purity TiO2. Good covering power and easy to disperse." },
  { name: "Subhan Khan", location: "Moradabad, Uttar Pradesh", rating: 5, date: "22 Mar 2026", product: "Green Chrome Oxide Powder", comment: "Stable colour and good quality. Using it in ceramic applications." },
  { name: "Kasper Construction Chemicals", location: "Kochi, Kerala", rating: 5, date: "07 Feb 2026", product: "Titanium Dioxide", comment: "Reliable supplier. Product quality is consistent every time." },
  { name: "Ravinder Ronjhwal", location: "Delhi, Delhi", rating: 3, date: "10 Feb 2026", product: "Cabot Monarch 1300 Carbon Black", comment: "Average quality. Some batches had slight variation in particle size." },
  { name: "Sudhindra", location: "Dharwad, Karnataka", rating: 4, date: "27 Dec 2025", product: "Chrome Oxide Green", comment: "Decent product. Colour is good but packing could be better." },
  { name: "Atisha Kumar Hajare", location: "Sadalgi, Karnataka", rating: 5, date: "24 Dec 2025", product: "Titanium Dioxide", comment: "Very good material. Whitening effect is excellent." },
];

const average = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

/* Autoplay timing */
const AUTOPLAY_MS = 2500;
const RESUME_AFTER_MS = 3000;

/* How far from the track's left edge a card should sit when "active":
   centered on mobile (snap-center), flush left from sm up (snap-start). */
function alignInset(track, card) {
  const align = window.getComputedStyle(card).scrollSnapAlign || "";
  return align.includes("center") ? (track.clientWidth - card.offsetWidth) / 2 : 0;
}

function Stars({ value, className = "h-4 w-4" }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`${className} ${i < Math.round(value) ? "fill-[#f5b82e] text-[#f5b82e]" : "text-[#cfe0f3]"}`}
        />
      ))}
    </span>
  );
}

function ReviewCard({ r }) {
  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dbe6f5] bg-white shadow-[0_10px_24px_-16px_rgba(30,80,180,0.35)] transition duration-500 hover:-translate-y-1 hover:border-[#d6b65f] hover:shadow-[0_18px_32px_-16px_rgba(30,80,180,0.45)]">
      {/* navy header: avatar, name, city */}
      <figcaption className="relative flex items-center gap-3.5 bg-gradient-to-b from-[#0f3d92] to-[#0a2a63] px-5 py-5">
        <Quote
          aria-hidden="true"
          className="absolute -right-3 -top-3 h-24 w-24 text-white/[0.07]"
          strokeWidth={1.2}
        />
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#d6b65f] font-serif text-[22px] font-semibold text-[#0a2e6e] ring-4 ring-white/15">
          {r.name[0].toUpperCase()}
        </span>
        <span className="relative min-w-0">
          <span className="line-clamp-2 block font-serif text-[18px] font-semibold leading-[1.2] text-white">
            {r.name}
          </span>
          <span className="mt-1 flex items-center gap-1 text-[12.5px] text-white/75">
            <MapPin className="h-3 w-3 shrink-0 text-[#e6c778]" />
            <span className="truncate">{r.location}</span>
          </span>
        </span>
      </figcaption>

      <div className="h-[3px] bg-gradient-to-r from-[#d6b65f] via-[#e6c778] to-[#d6b65f]" />

      {/* body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52667d]">
            Purchased
          </p>
          <p className="mt-1.5 flex items-start gap-2 font-serif text-[19px] font-semibold leading-[1.25] text-[#0f2a5c]">
            <Package className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#c8921f]" />
            {r.product}
          </p>

          {/* customer's review text, shown only when provided */}
          {r.comment && (
            <blockquote className="mt-3 border-l-2 border-[#e6c778] pl-3">
              <p className="line-clamp-4 text-[14px] italic leading-[1.6] text-[#3d5068]">
                “{r.comment}”
              </p>
            </blockquote>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#e6eef9] pt-4">
          <Stars value={r.rating} className="h-[18px] w-[18px]" />
          <span className="rounded-full bg-[#eef6fd] px-3 py-1 text-[12px] font-medium text-[#1b3f8b]">
            {r.date}
          </span>
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const total = reviews.length;

  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const resumeTimer = useRef(null);

  const paused = hovering || focused || interacting || !onScreen || !tabVisible || reducedMotion;

  /* Pause on any manual interaction, then resume after a quiet period */
  const pauseForUser = useCallback(() => {
    setInteracting(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setInteracting(false), RESUME_AFTER_MS);
  }, []);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    let best = 0;
    let bestD = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const target = child.offsetLeft - el.offsetLeft - alignInset(el, child);
      const d = Math.abs(target - el.scrollLeft);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    activeRef.current = best;
    setActive((a) => (a === best ? a : best));
  }, []);

  const scrollToCard = useCallback(
    (i) => {
      const el = trackRef.current;
      const child = el?.children[Math.max(0, Math.min(total - 1, i))];
      if (!el || !child) return;
      el.scrollTo({
        left: child.offsetLeft - el.offsetLeft - alignInset(el, child),
        behavior: "smooth",
      });
    },
    [total]
  );

  const goNext = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else scrollToCard(activeRef.current + 1);
  }, [scrollToCard]);

  const goPrev = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    if (el.scrollLeft <= 8) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else scrollToCard(activeRef.current - 1);
  }, [scrollToCard]);

  /* ---------- autoplay loop ---------- */
  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, goNext]);

  /* Only run while the section is on screen */
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setOnScreen(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  /* Stop when the browser tab is in the background */
  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("resize", onScroll);
      clearTimeout(resumeTimer.current);
    };
  }, [onScroll]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative isolate overflow-x-clip bg-white"
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative mx-auto max-w-[1760px] px-4 py-12 sm:px-[4%] sm:py-16 lg:px-[3%] lg:py-20">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-[760px] text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm sm:px-4 sm:py-2 sm:text-[13px]">
              <Quote className="h-4 w-4 text-[#c8921f]" />
              Testimonials
            </span>

            <h2 className="mt-4 text-balance font-serif text-[26px] font-semibold leading-[1.18] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] sm:leading-[1.1] lg:text-[clamp(34px,3.2vw,52px)]">
              What Our Customers
              <em className="block font-medium italic text-[#c8921f]">Say About Us</em>
            </h2>

            {/* rating summary, computed from the reviews below */}
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#dbe6f5] bg-white px-4 py-2 shadow-sm">
              <span className="font-serif text-[22px] font-semibold leading-none text-[#0f2a5c]">
                {average.toFixed(1)}
              </span>
              <Stars value={average} className="h-4 w-4" />
              <span className="text-[12.5px] text-[#52667d]">{total} reviews</span>
            </div>
          </motion.div>

          {/* desktop arrows */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              aria-label="Previous review"
              onClick={() => {
                pauseForUser();
                goPrev();
              }}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-gold-deep shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105 hover:bg-gold hover:text-gold-ink"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next review"
              onClick={() => {
                pauseForUser();
                goNext();
              }}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-gold-deep shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105 hover:bg-gold hover:text-gold-ink"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          onPointerDown={pauseForUser}
          onTouchStart={pauseForUser}
          onWheel={pauseForUser}
          onKeyDown={pauseForUser}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          className="-mx-4 -my-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth px-[max(6vw,calc((100vw-440px)/2))] py-10 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-[4%] sm:px-[4%] lg:-mx-0 lg:gap-6 lg:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
        >
          {reviews.map((r, i) => (
            <motion.div
              key={`${r.name}-${r.date}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="w-[88vw] max-w-[440px] shrink-0 snap-center sm:w-[52%] sm:max-w-none sm:snap-start lg:w-[calc((100%-3rem)/3)]"
            >
              <ReviewCard r={r} />
            </motion.div>
          ))}
        </div>

        {/* counter: 14 dots is too many, so show a compact counter instead */}
        <p className="text-center text-[12px] font-semibold tracking-[0.18em] text-[#0a2e6e]/70">
          {String(active + 1).padStart(2, "0")} <span className="text-[#0a2e6e]/30">/</span>{" "}
          {String(total).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}