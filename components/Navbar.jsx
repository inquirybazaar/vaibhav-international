"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, LayoutGrid, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import QuoteModal from "@/components/ui/QuoteModal";
import { categories, products } from "@/lib/products";

const catalogue = products.map((p) => ({
  slug: p.slug,
  title: p.name,
  image: p.image,
  category: categories.find((c) => c.id === p.category)?.label,
}));

const categoryList = categories.map((c) => {
  const items = products.filter((p) => p.category === c.id);
  return {
    slug: c.id,
    name: c.label,
    count: items.length,
    // first product image in the category is used as its thumbnail
    image: items.find((p) => p.image)?.image ?? null,
  };
});

const links = [
  { label: "Home", id: "home", link: "/" },
  { label: "Products", id: "products", link: "/products", dropdown: true },
  { label: "About Us", id: "about", link: "/about" },
  { label: "Contact", id: "contact", link: "/contact" },
  { label: "Blogs", id: "blog", link: "/blogs" },
];

const categoryHref = (category) =>
  `/products?category=${encodeURIComponent(category.slug)}`;
const productHref = (product) => `/products/${product.slug}`;

function isActive(pathname, href) {
  if (!pathname) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [activeCat, setActiveCat] = useState(categoryList[0]?.slug || "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setMega(false);
    setMobileProducts(false);
  }, [pathname]);

  // Close the mega menu on Escape or when clicking outside the header
  useEffect(() => {
    if (!mega) return;
    const onClick = (e) => {
      if (!e.target.closest("header")) setMega(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMega(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [mega]);

  const activeCategory = categoryList.find((c) => c.slug === activeCat);

  const catProducts = useMemo(
    () => catalogue.filter((p) => p.category === activeCategory?.name),
    [activeCategory]
  );

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={() => setMega(false)}
      className="sticky top-0 z-50 -mb-[72px] border-b border-transparent bg-white/5 backdrop-blur-[12px] transition-[background-color,border-color,box-shadow] duration-300 lg:-mb-[104px]"
    >
      <div className="mx-auto flex h-[72px] max-w-full items-center justify-between px-[5%] lg:h-[104px] lg:px-[3%]">
        <div className="logo-box">
          <Logo />
        </div>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((l) => {
            const current = isActive(pathname, l.link);
            const highlighted = current || (l.dropdown && mega);
            return (
              <Link
                key={l.label}
                href={l.link}
                onMouseEnter={() => setMega(!!l.dropdown)}
                onFocus={() => setMega(!!l.dropdown)}
                aria-current={current ? "page" : undefined}
                aria-haspopup={l.dropdown ? "true" : undefined}
                aria-expanded={l.dropdown ? mega : undefined}
                className={`relative flex items-center gap-1 py-1 text-[18px] xl:text-[18px] font-semibold transition-colors ${
                  highlighted
                    ? "text-gold-bright"
                    : "text-gold-deep hover:text-gold-bright"
                }`}
              >
                {l.label}

                {l.dropdown && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mega ? "rotate-180" : ""
                    }`}
                  />
                )}

                {current && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            onClick={() => {
              setMega(false);
              setQuoteOpen(true);
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="hidden items-center gap-2 rounded-full bg-gold px-6 py-3 text-[14px] font-semibold text-gold-ink shadow-lg transition-colors hover:brightness-105 sm:inline-flex"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-gold-deep lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            key="mega"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-0 top-full hidden lg:block"
          >
            <div className="pointer-events-auto mx-auto h-[min(560px,calc(100vh-142px))] w-[calc(100%-2rem)] max-w-[1300px] overflow-hidden rounded-b-[28px] border border-t-0 border-white/15 bg-brand-800 p-6 shadow-[0_24px_60px_rgba(21,79,123,0.22)]">
              <div className="grid h-full grid-cols-[300px_minmax(0,1fr)] gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
                {/* Categories */}
                <div className="min-h-0 overflow-y-auto overscroll-contain rounded-2xl border border-white/20 bg-white/10 p-4 [scrollbar-color:#9cc4e4_transparent] [scrollbar-width:thin]">
                  <div className="flex items-center justify-between border-b border-white/20 pb-3">
                    <span className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-white">
                      <LayoutGrid className="h-4 w-4 text-white" />
                      Categories
                    </span>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[12px] font-bold text-white">
                      {categoryList.length}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {categoryList.map((category) => {
                      const active = category.slug === activeCat;
                      return (
                        <li key={category.slug}>
                          <Link
                            href={categoryHref(category)}
                            onClick={() => setMega(false)}
                            onMouseEnter={() => setActiveCat(category.slug)}
                            onFocus={() => setActiveCat(category.slug)}
                            className={`flex items-center gap-3 rounded-xl p-2.5 transition ${
                              active
                                ? "bg-white text-gold-deep shadow-md ring-2 ring-gold"
                                : "bg-white text-gold-deep hover:bg-gold-soft"
                            }`}
                          >
                            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-white text-[16px] font-extrabold text-gold-deep/40">
                              {category.image ? (
                                <img
                                  src={category.image}
                                  alt=""
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                category.name.charAt(0)
                              )}
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-[14.5px] font-bold leading-snug">
                                {category.name}
                              </span>
                              <span className="block text-[12px] text-gold-deep/80">
                                {category.count} Products
                              </span>
                            </span>

                            <ArrowRight
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-gold-bright" : "text-gold-deep/40"
                              }`}
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Products of the hovered category */}
                <div className="flex min-h-0 min-w-0 flex-col">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="text-[16px] font-extrabold text-white">
                      {activeCategory?.name}
                    </h3>
                    <div className="flex gap-4 text-[13px] font-bold">
                      {activeCategory && (
                        <Link
                          href={categoryHref(activeCategory)}
                          onClick={() => setMega(false)}
                          className="text-white hover:underline"
                        >
                          View category
                        </Link>
                      )}
                      <Link
                        href="/products"
                        onClick={() => setMega(false)}
                        className="text-white/80 hover:text-white"
                      >
                        All products
                      </Link>
                    </div>
                  </div>

                  {/* key resets the scroll position when the category changes */}
                  <ul
                    key={activeCat}
                    className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-y-auto overscroll-contain pb-2 pr-2 [scrollbar-color:#9cc4e4_transparent] [scrollbar-width:thin]"
                  >
                    {catProducts.map((product, index) => (
                      <li key={product.slug}>
                        <Link
                          href={productHref(product)}
                          onClick={() => setMega(false)}
                          className="group flex h-full items-center gap-3 rounded-2xl border border-[#dce6f2] bg-white p-3 transition hover:border-gold hover:shadow-md"
                        >
                          <span className="grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-xl border border-[#e8f0f9] bg-white text-[20px] font-extrabold text-gold-deep/30">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-contain p-1"
                              />
                            ) : (
                              product.title.charAt(0)
                            )}
                          </span>

                          <span className="min-w-0">
                            <span className="block text-[11px] font-extrabold tracking-wider text-gold-bright">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="block text-[14px] font-semibold leading-snug text-gold-deep">
                              {product.title}
                            </span>
                            <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-gold-deep/80 group-hover:text-gold-bright">
                              View Product
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}

                    {catProducts.length === 0 && (
                      <li className="col-span-2 py-8 text-center text-[14px] text-white/70">
                        No products in this category yet.
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#dce6f2] bg-white lg:hidden"
          >
            <div className="flex max-h-[calc(100dvh-84px)] flex-col gap-1 overflow-y-auto px-5 py-4">
              {links.map((l, i) => {
                const current = isActive(pathname, l.link);
                return (
                  <motion.div
                    key={l.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <div className="flex items-center">
                      <Link
                        href={l.link}
                        onClick={() => setOpen(false)}
                        aria-current={current ? "page" : undefined}
                        className={`flex flex-1 items-center justify-between rounded-lg px-3 py-3 text-base font-semibold ${
                          current
                            ? "bg-gold-soft text-gold-deep"
                            : "text-gold-deep hover:bg-gold-soft"
                        }`}
                      >
                        {l.label}
                        {current && (
                          <span className="h-2 w-2 rounded-full bg-gold" />
                        )}
                      </Link>

                      {l.dropdown && (
                        <button
                          type="button"
                          aria-label="Show categories"
                          aria-expanded={mobileProducts}
                          onClick={() => setMobileProducts(!mobileProducts)}
                          className="p-3 text-gold-deep"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${
                              mobileProducts ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {l.dropdown && mobileProducts && (
                      <div className="mb-2 ml-3 border-l-2 border-[#4C8DFF]/50 pl-3">
                        {categoryList.map((category) => (
                          <Link
                            key={category.slug}
                            href={categoryHref(category)}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-[14px] text-gold-deep hover:text-gold-bright"
                          >
                            {category.name}{" "}
                            <span className="text-gold-deep/70">
                              ({category.count})
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setQuoteOpen(true);
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-base font-semibold text-gold-ink"
              >
                Get a Quote
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </motion.header>
  );
}