"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { Check, ChevronDown, ListFilter, Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { categories, products } from "@/lib/products";
import { iconFor } from "./categoryIcons";

const PAGE_SIZE = 24;

/* ---------- mobile bottom sheet for categories ---------- */
function CategorySheet({ open, onClose, value, onSelect, options }) {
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
                <h3 id="category-sheet-title" className="text-[19px] font-extrabold tracking-[-0.02em] text-[#102044]">
                  Filter by category
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Close"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#eaf2ff] text-[#154f7b] transition hover:bg-[#dbe8fb]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="h-px shrink-0 bg-[#e6eef9]" />

            {/* options */}
            <ul className="flex-1 overflow-y-auto overscroll-contain px-3 py-2 pb-[max(16px,env(safe-area-inset-bottom))]">
              {options.map((c) => {
                const on = value === c.id;
                const Icon = iconFor(c.icon);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(c.id)}
                      aria-pressed={on}
                      className={`flex w-full items-center gap-3 rounded-[14px] px-3 py-3.5 text-left transition ${
                        on ? "bg-gold text-gold-ink" : "text-[#18315b] active:bg-gold-soft"
                      }`}
                    >
                      <Icon size={17} className={on ? "text-gold-ink" : "text-gold-deep"} />
                      <span className="flex-1 text-[15px] font-bold">{c.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                          on ? "bg-white/50 text-gold-ink" : "bg-[#eaf2ff] text-[#154f7b]"
                        }`}
                      >
                        {c.count}
                      </span>
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          on ? "border-gold-ink bg-white text-gold-ink" : "border-[#c5d4e8]"
                        }`}
                      >
                        {on && <Check size={12} strokeWidth={3} />}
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

export default function ProductCatalogue() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const requested = params.get("category");
  const active = categories.some((c) => c.id === requested) ? requested : "all";

  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);

  const counts = useMemo(() => {
    const map = { all: products.length };
    products.forEach((p) => (map[p.category] = (map[p.category] || 0) + 1));
    return map;
  }, []);

  // "All" + every category, shared by the desktop tabs and the mobile sheet
  const options = useMemo(
    () =>
      [{ id: "all", label: "All Products", icon: "flask" }, ...categories].map((c) => ({
        ...c,
        count: counts[c.id] ?? 0,
      })),
    [counts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (!q || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q))
    );
  }, [active, query]);

  const setCategory = (id) => {
    setLimit(PAGE_SIZE);
    router.replace(id === "all" ? pathname : `${pathname}?category=${id}`, { scroll: false });
  };

  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const pickFromSheet = (id) => {
    setCategory(id);
    setSheetOpen(false);
  };

  const activeCategory = categories.find((c) => c.id === active);
  const shown = filtered.slice(0, limit);
  const ActiveIcon = iconFor(activeCategory ? activeCategory.icon : "flask");

  return (
    <section id="catalogue" className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      {/* category tabs (tablet & desktop only; mobile uses the filter button + sheet) */}
      <div className="hidden flex-wrap gap-2.5 sm:flex" role="tablist" aria-label="Product categories">
        {options.map((c) => {
          const Icon = iconFor(c.icon);
          const isActive = c.id === active;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setCategory(c.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-bold transition-all ${
                isActive
                  ? "border-gold bg-gold text-gold-ink shadow-[0_10px_24px_rgba(176,125,36,0.3)]"
                  : "border-[#cfdcee] bg-white text-[#18315b] hover:border-gold hover:text-gold-deep"
              }`}
            >
              <Icon size={15} />
              {c.label}
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  isActive ? "bg-white/50 text-gold-ink" : "bg-[#eaf2ff] text-[#154f7b]"
                }`}
              >
                {c.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* category blurb + search */}
      <div className="flex flex-col gap-4 sm:mt-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[760px]">
          <h2 className="text-[24px] font-extrabold tracking-[-0.03em] text-[#102044] sm:text-[30px]">
            {activeCategory ? activeCategory.label : "All Products"}
          </h2>
          <p className="mt-2 text-[14px] leading-[1.75] text-[#52627e]">
            {activeCategory
              ? activeCategory.blurb
              : "Rutile titanium dioxide, road-marking materials and machines, glass beads, hydrocarbon resins, stearates, starch and industrial chemicals – ask us about any of our 280+ raw materials."}
          </p>
        </div>

        <div className="flex w-full gap-3 lg:w-[420px]">
          {/* mobile-only: opens the category sheet */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            className={`flex h-11 min-w-0 max-w-[46%] shrink-0 items-center gap-2 rounded-[12px] border pl-3.5 pr-3 text-[13px] font-bold transition sm:hidden ${
              activeCategory
                ? "border-gold bg-gold text-gold-ink"
                : "border-[#cfdcee] bg-white text-[#18315b]"
            }`}
          >
            {activeCategory ? <ActiveIcon size={15} className="shrink-0" /> : <ListFilter size={15} className="shrink-0 text-[#687792]" />}
            <span className="min-w-0 flex-1 truncate text-left">
              {activeCategory ? activeCategory.label : "Filter"}
            </span>
            <ChevronDown size={15} className="shrink-0 opacity-70" />
          </button>

          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">Search products</span>
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8794aa]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="Search products…"
              className="h-11 w-full rounded-[12px] border border-[#cfdcee] bg-white pl-10 pr-10 text-[14px] text-[#101d3d] outline-none transition focus:border-[#154f7b] focus:ring-4 focus:ring-[#154f7b]/10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-[#687792] hover:bg-[#eaf2ff]"
              >
                <X size={15} />
              </button>
            )}
          </label>
        </div>
      </div>

      <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] text-[#8794aa]">
        Showing {shown.length} of {filtered.length} products
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-[18px] border border-dashed border-[#b9cbe4] bg-white p-10 text-center">
          <p className="text-[16px] font-bold text-[#101d3d]">No products match your search.</p>
          <p className="mt-1 text-[13px] text-[#687792]">
            We supply 280+ raw materials – contact us and we will source it for you.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 rounded-[10px] bg-gold px-5 py-2.5 text-[12px] font-bold text-gold-ink"
          >
            Clear search
          </button>
        </div>
      ) : (
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 [&>*]:min-w-0">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {shown.length < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="rounded-full border border-gold bg-white px-7 py-3 text-[13px] font-bold text-gold-deep transition-all hover:border-gold-bright hover:bg-gold-soft"
          >
            Show more products
          </button>
        </div>
      )}

      <CategorySheet
        open={sheetOpen}
        onClose={closeSheet}
        value={active}
        onSelect={pickFromSheet}
        options={options}
      />
    </section>
  );
}