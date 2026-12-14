"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  ChevronDown,
  ListFilter,
  PackageSearch,
  Search,
  X,
} from "lucide-react";
import Img from "@/components/ui/Img";
import { categories, products, formatPrice } from "@/lib/products";

const PAGE_SIZE = 12;

const SORTS = [
  { id: "default", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];

const counts = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, {});

const validCategory = (id) => id === "all" || categories.some((c) => c.id === id);

// "All" + every category, used by both the desktop chips and the mobile sheet
const CATEGORY_OPTIONS = [
  { id: "all", label: "All Products", count: products.length },
  ...categories.map((c) => ({ id: c.id, label: c.label, count: counts[c.id] || 0 })),
];

function ProductCard({ p, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index % PAGE_SIZE, 8) * 0.03 }}
      className="h-full"
    >
      <Link
        href={`/products/${p.slug}`}
        aria-label={p.name}
        className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#dbe6f5] bg-white shadow-[0_10px_24px_-16px_rgba(30,80,180,0.35)] transition duration-500 hover:-translate-y-1 hover:border-[#d6b65f] hover:shadow-[0_18px_32px_-16px_rgba(30,80,180,0.45)] sm:rounded-[22px]"
      >
        <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-white">
          <Img
            src={p.images?.length ? p.images : p.image}
            alt={p.name}
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col border-t border-[#e6eef9] bg-[#fff] p-3 sm:p-4">
          <span className="w-fit max-w-full truncate rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#1b3f8b] sm:text-[11px]">
            {p.categoryLabel}
          </span>

          <h3 className="mt-2 line-clamp-2 text-[14px] font-semibold leading-[1.25] text-[#0f2a5c] sm:text-[15.5px]">
            {p.name}
          </h3>

          {/* pushes price/CTA to the bottom so every card lines up */}
          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <div className="min-w-0">
              {p.price ? (
                <>
                  <p className="text-[15px] font-bold leading-none text-[#0a2e6e] sm:text-[17px]">
                    {formatPrice(p.price)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#52667d]">per {p.priceUnit}</p>
                </>
              ) : (
                <p className="text-[12.5px] font-medium text-[#52667d]">Price on request</p>
              )}
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-gold-ink transition duration-300 group-hover:translate-x-0.5 group-hover:brightness-105">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ---------- mobile bottom sheet for categories ---------- */
function CategorySheet({ open, onClose, value, onSelect }) {
  const dragControls = useDragControls();

  // lock page scroll, close on Escape, and close if the screen grows past mobile
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    const mq = window.matchMedia("(min-width: 640px)");
    const onMq = (e) => e.matches && onClose();
    mq.addEventListener?.("change", onMq);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener?.("change", onMq);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-sheet-title"
        >
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0a1d3f]/50 backdrop-blur-[2px]"
          />

          {/* sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            drag="y"
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 500) onClose();
            }}
            className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[24px] bg-white shadow-[0_-20px_40px_-20px_rgba(10,46,110,0.45)]"
          >
            {/* drag handle + header (drag to dismiss from here only, so the list can scroll) */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="shrink-0 touch-none cursor-grab px-5 pt-3 active:cursor-grabbing"
            >
              <div className="mx-auto h-1.5 w-11 rounded-full bg-[#d5e0ef]" />
              <div className="mt-3 flex items-center justify-between pb-3">
                <h3
                  id="category-sheet-title"
                  className="font-serif text-[19px] font-semibold text-[#0f2a5c]"
                >
                  Filter by category
                </h3>
                <button
                  onClick={onClose}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef6fd] text-[#1b3f8b] transition hover:bg-[#dcecfa]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="h-px shrink-0 bg-[#e6eef9]" />

            {/* options */}
            <ul className="flex-1 overflow-y-auto overscroll-contain px-3 py-2 pb-[max(16px,env(safe-area-inset-bottom))]">
              {CATEGORY_OPTIONS.map((c) => {
                const on = value === c.id;
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => onSelect(c.id)}
                      aria-pressed={on}
                      className={`flex w-full items-center gap-3 rounded-[14px] px-3 py-3.5 text-left transition ${
                        on ? "bg-gold text-gold-ink" : "text-[#0f2a5c] active:bg-gold-soft"
                      }`}
                    >
                      <span className="flex-1 text-[15px] font-medium">{c.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                          on ? "bg-white/50 text-gold-ink" : "bg-[#eef6fd] text-[#1b3f8b]"
                        }`}
                      >
                        {c.count}
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          on ? "border-gold-ink bg-white text-gold-ink" : "border-[#c5d4e8]"
                        }`}
                      >
                        {on && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Products() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);

  // read ?category=<id> on first load (the other sections link here)
  useEffect(() => {
    try {
      const c = new URLSearchParams(window.location.search).get("category");
      if (c && validCategory(c)) setCategory(c);
    } catch {}
  }, []);

  // keep the URL in sync so a filtered view can be shared
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (category === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", category);
      window.history.replaceState(null, "", url);
    } catch {}
  }, [category]);

  // any filter change starts again from the first page
  useEffect(() => setVisible(PAGE_SIZE), [category, query, sort]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q))
    );
    if (sort === "price-asc" || sort === "price-desc") {
      const dir = sort === "price-asc" ? 1 : -1;
      // products without a price always go last
      list = [...list].sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return (a.price - b.price) * dir;
      });
    } else if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [category, query, sort]);

  const shown = filtered.slice(0, visible);
  const activeCat = categories.find((c) => c.id === category);
  const hasFilters = category !== "all" || query || sort !== "default";

  const reset = () => {
    setCategory("all");
    setQuery("");
    setSort("default");
  };

  const closeSheet = () => setSheetOpen(false);
  const pickFromSheet = (id) => {
    setCategory(id);
    setSheetOpen(false);
  };

  const chip = ({ id, label, count }) => {
    const on = category === id;
    return (
      <button
        key={id}
        onClick={() => setCategory(id)}
        aria-pressed={on}
        className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-medium transition ${
          on
            ? "border-gold bg-gold text-gold-ink shadow-[0_8px_18px_-8px_rgba(176,125,36,0.7)]"
            : "border-[#dbe6f5] bg-white text-[#0f2a5c] hover:border-[#d6b65f]"
        }`}
      >
        {label}
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            on ? "bg-white/50 text-gold-ink" : "bg-[#eef6fd] text-[#1b3f8b]"
          }`}
        >
          {count}
        </span>
      </button>
    );
  };

  return (
    <section id="products" className="relative isolate overflow-x-clip bg-white">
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
            <PackageSearch className="h-4 w-4 text-[#c8921f]" />
            Our Products
          </span>
          <h2 className="mt-4 text-balance font-serif text-[26px] font-semibold leading-[1.18] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] sm:leading-[1.1] lg:text-[clamp(34px,3.2vw,52px)]">
            Find the Right Product
            <em className="block font-medium italic text-[#c8921f]">For Your Application</em>
          </h2>
        </motion.div>

        {/* ---------- category chips (tablet & desktop only) ---------- */}
        <div
          role="group"
          aria-label="Filter by category"
          className="mt-10 hidden flex-wrap justify-center gap-2.5 sm:flex"
        >
          {CATEGORY_OPTIONS.map(chip)}
        </div>

        {/* ---------- search + filter + sort ---------- */}
        <div className="mx-auto mt-7 flex max-w-[860px] flex-col gap-3 sm:mt-4 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52667d]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="h-12 w-full rounded-full border border-[#dbe6f5] bg-white pl-11 pr-4 text-[15px] text-[#0f2a5c] outline-none transition placeholder:text-[#8da0b8] focus:border-[#0a2e6e] focus:ring-2 focus:ring-[#0a2e6e]/15"
            />
          </label>

          <div className="flex gap-3 sm:w-[230px]">
            {/* mobile-only: opens the category sheet */}
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              className={`relative flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border pl-4 pr-3 text-[14px] font-medium transition sm:hidden ${
                activeCat
                  ? "border-gold bg-gold text-gold-ink"
                  : "border-[#dbe6f5] bg-white text-[#0f2a5c]"
              }`}
            >
              <ListFilter className={`h-4 w-4 shrink-0 ${activeCat ? "text-gold-ink" : "text-[#52667d]"}`} />
              <span className="min-w-0 flex-1 truncate text-left">
                {activeCat ? activeCat.label : "Filter"}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 opacity-70" />
            </button>

            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Sort products</span>
              <ArrowUpDown className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52667d]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-12 w-full appearance-none truncate rounded-full border border-[#dbe6f5] bg-white pl-10 pr-3 text-[14px] text-[#0f2a5c] outline-none transition focus:border-[#0a2e6e] focus:ring-2 focus:ring-[#0a2e6e]/15 sm:pl-11 sm:pr-4 sm:text-[15px]"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* ---------- result summary ---------- */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 sm:mt-8">
          <p className="text-[14px] text-[#52667d]" aria-live="polite">
            Showing <strong className="text-[#0f2a5c]">{shown.length}</strong> of{" "}
            <strong className="text-[#0f2a5c]">{filtered.length}</strong>
            {activeCat ? ` in ${activeCat.label}` : " products"}
          </p>
          {hasFilters && (
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1.5 text-[13px] font-medium text-gold-deep transition hover:brightness-95"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {/* ---------- grid ---------- */}
        {shown.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6 2xl:grid-cols-4">
            {shown.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-[24px] border border-dashed border-[#b3c8e6] bg-[#f6faff] px-6 py-14 text-center">
            <PackageSearch className="h-10 w-10 text-[#c8921f]" strokeWidth={1.4} />
            <p className="mt-4 font-serif text-[20px] font-semibold text-[#0f2a5c]">No products found</p>
            <p className="mt-1 max-w-[360px] text-[14.5px] text-[#52667d]">
              Try a different category or search word, or clear the filters.
            </p>
            <button
              onClick={reset}
              className="mt-5 rounded-full bg-gold px-6 py-2.5 text-[14px] font-semibold text-gold-ink transition hover:brightness-105"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* ---------- load more ---------- */}
        {filtered.length > visible && (
          <div className="mt-8 flex justify-center sm:mt-10">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="group inline-flex w-full items-center justify-between gap-4 rounded-full border border-[#d3b76e] bg-gold py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold text-gold-ink shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:brightness-105 sm:w-auto sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px]"
            >
              Show more products
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-deep">
                <ArrowRight className="h-4 w-4 rotate-90" />
              </span>
            </button>
          </div>
        )}
      </div>

      <CategorySheet open={sheetOpen} onClose={closeSheet} value={category} onSelect={pickFromSheet} />
    </section>
  );
}