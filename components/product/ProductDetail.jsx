"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Droplets,
  Factory,
  FileText,
  FlaskConical,
  Headphones,
  Layers,
  MessageCircle,
  Package,
  Palette,
  Phone,
  Send,
  ShieldCheck,
  Sun,
  Thermometer,
  Truck,
  Zap,
} from "lucide-react";
import ProductMedia from "./ProductMedia";
import ProductCard from "./ProductCard";
import QuoteModal from "@/components/ui/QuoteModal";
import { formatPrice } from "@/lib/products";
import { company, whatsappLink } from "@/lib/company";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "applications", label: "Applications" },
  { id: "specifications", label: "Specifications" },
  { id: "how-to-order", label: "How to order" },
  { id: "faqs", label: "FAQs" },
];

const trust = [
  { icon: ShieldCheck, text: "Quality-assured materials" },
  { icon: BadgeCheck, text: "Industrial-grade supply" },
  { icon: Headphones, text: "Responsive support" },
];

/* Used when a product has no features of its own */
const defaultFeatures = [
  { icon: ShieldCheck, text: "Consistent quality, batch after batch" },
  { icon: Factory, text: "Suitable for industrial and commercial use" },
  { icon: Package, text: "Available in bulk and standard packaging" },
  { icon: FileText, text: "Technical guidance and documentation on request" },
];

/* Picks an icon for a feature written as plain text (first match wins) */
const featureIconRules = [
  [/pack|bulk|supply|deliver|available|stock/i, Package],
  [/document|technical|guidance|support|datasheet|sds|coa/i, FileText],
  [/uv|sunlight|weather|outdoor/i, Sun],
  [/heat|temperature|thermal/i, Thermometer],
  [/conduct|electric/i, Zap],
  [/solvent|water|liquid|soluble|aqueous/i, Droplets],
  [/disper|particle|mesh|fine|size|texture/i, Layers],
  [/opacity|whiteness|brightness|colou?r|shade|tint|pigment|gloss|undertone/i, Palette],
  [/durab|resist|stab|strength|protect/i, ShieldCheck],
  [/quality|consistent|purity|certified|assured|grade|batch/i, BadgeCheck],
  [/industrial|process|production|manufactur|commercial/i, Factory],
  [/plastic|paint|coating|ink|rubber|textile|paper|suitable|application|use/i, FlaskConical],
];

function pickFeatureIcon(text) {
  const rule = featureIconRules.find(([re]) => re.test(text));
  return rule ? rule[1] : CheckCircle2;
}

const steps = [
  {
    icon: Send,
    title: "Send your enquiry",
    text: "Tell us the product, quantity and delivery location.",
  },
  {
    icon: ClipboardList,
    title: "Get a quote",
    text: "Our team replies with current pricing and availability.",
  },
  {
    icon: FileText,
    title: "Confirm the details",
    text: "Review grade, packaging and any technical information.",
  },
  {
    icon: Truck,
    title: "Receive your order",
    text: "We dispatch and keep you updated until delivery.",
  },
];

const stats = [
  { value: "TiO₂", label: "Specialty grades" },
  { value: "100+", label: "Product range" },
  { value: "Pan-India", label: "Supply reach" },
  { value: "B2B", label: "Industrial focus" },
];

const overviewNote =
  "This product is intended for industrial and commercial use. Performance can vary with formulation, processing conditions, dosage and the intended application, so we recommend testing a sample or trial batch before full-scale use. Before handling, please read the safety data sheet and any available technical information carefully. Store the material in its original, tightly closed packaging, protected from moisture, heat and direct sunlight, and keep it away from incompatible substances. Use suitable protective equipment and follow all applicable safety, transport and disposal regulations. Contact our team for guidance on grades, availability, packaging options, documentation, order quantities and delivery to your location.";

const sectionTitle =
  "text-[24px] font-extrabold tracking-[-0.02em] text-[#102044] sm:text-[28px]";

function Molecule({ className = "", delay = 0 }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
    >
      <img
        src="/images/molecule.webp"
        alt=""
        draggable={false}
        className="molecule-float h-auto w-full"
        style={{ animationDelay: `${delay}s` }}
      />
    </div>
  );
}

const moleculeCss = `
@keyframes molecule-float {
  0%   { transform: translate3d(0, 0, 0) rotate(0deg); }
  50%  { transform: translate3d(8px, -16px, 0) rotate(6deg); }
  100% { transform: translate3d(0, 0, 0) rotate(0deg); }
}
.molecule-float {
  animation: molecule-float 9s ease-in-out infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .molecule-float { animation: none; }
}
`;

export default function ProductDetail({ product, related = [] }) {
  const [open, setOpen] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const tabsRef = useRef(null);
  const overviewRef = useRef(null);
  const featuresRef = useRef(null);
  const [shorterColumn, setShorterColumn] = useState(null);

  const features = (product.features?.length ? product.features : defaultFeatures).map(
    (f) => (typeof f === "string" ? { text: f, icon: pickFeatureIcon(f) } : f)
  );

  const openQuote = () => setQuoteOpen(true);

  // Overview vs key features: the shorter column sticks, the taller one scrolls
  useEffect(() => {
    const overview = overviewRef.current;
    const features = featuresRef.current;
    if (!overview || !features) return;

    const compare = () => {
      const a = overview.offsetHeight;
      const b = features.offsetHeight;
      setShorterColumn(a === b ? null : a < b ? "overview" : "features");
    };

    // re-checks when fonts load, the screen resizes or the product changes
    const observer = new ResizeObserver(compare);
    observer.observe(overview);
    observer.observe(features);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const offset = 170;
      let current = sections[0].id;

      sections.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1].id;

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [product.slug]);

  // On small screens, keep the active tab visible in the tab bar
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.querySelector(`[href="#${activeSection}"]`);
    if (!tab) return;
    bar.scrollTo({
      left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeSection]);

  const hasPrice = typeof product.price === "number";

  const images = (product.images?.length ? product.images : [product.image]).filter(Boolean);

  // The column with fewer rows sticks while the longer one scrolls
  const specCount = product.specifications?.length || 0;
  const supplyCount = product.supply?.length || 0;

  const stickyColumn = "lg:sticky lg:top-[150px]";
  const specSticky = specCount < supplyCount ? stickyColumn : "";
  const supplySticky = supplyCount < specCount ? stickyColumn : "";

  // Optional meta chips from product-specific fields
  const metaChips = [
    product.grade && { label: "Grade", value: product.grade },
    product.brand && { label: "Brand", value: product.brand },
    product.form && { label: "Form", value: product.form },
  ].filter(Boolean);

  return (
    // overflow-x-clip (not hidden) keeps the sticky elements working
    <div className="relative overflow-x-clip bg-[#f8faff] text-[#101d3d]">
      <style>{moleculeCss}</style>

      {/* page-edge molecules */}
      <Molecule className="-right-16 top-[90px] hidden w-[320px] opacity-70 lg:block" />
      <Molecule
        delay={-3}
        className="-left-20 top-[1150px] hidden w-[280px] rotate-[25deg] opacity-70 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-16 pt-[calc(2rem+32px)] sm:px-8 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#687792]"
        >
          <Link href="/" className="hover:text-[#154f7b]">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href="/products" className="hover:text-[#154f7b]">
            Products
          </Link>
          <ChevronRight size={14} />
          <Link
            href={`/products?category=${product.category}`}
            className="hover:text-[#154f7b]"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight size={14} />
          <span className="text-[#102044]">{product.name}</span>
        </nav>

        {/* hero */}
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-[110px] lg:self-start">
            <div className="aspect-square overflow-hidden rounded-[22px] border border-[#dce6f2] bg-white shadow-[0_18px_40px_rgba(20,75,150,0.08)]">
              <ProductMedia product={product} image={images[activeImage]} />
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
                {images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`aspect-square overflow-hidden rounded-xl border bg-white p-2 transition-all ${
                      activeImage === i
                        ? "border-[#154f7b] ring-2 ring-[#154f7b]/25"
                        : "border-[#dce6f2] hover:border-[#154f7b]/50"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="inline-block rounded-full border border-[#cfe0fa] bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#154f7b]">
              {product.categoryLabel}
            </span>
            <h1 className="mt-3 text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#102044] sm:text-[40px]">
              {product.name}
            </h1>

            {/* product-specific meta chips (grade / brand / form) */}
            {metaChips.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {metaChips.map((chip) => (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dce6f2] bg-[#f8faff] px-3 py-1 text-[12.5px] font-semibold text-[#18315b]"
                  >
                    <span className="text-[#8794aa]">{chip.label}:</span>
                    {chip.value}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-3 text-[15.5px] leading-[1.8] text-[#52627e]">
              {product.overview}
            </p>

            <p className="mt-5 text-[30px] font-extrabold text-[#0c2452]">
              {hasPrice ? (
                <>
                  {formatPrice(product.price)}
                  <span className="text-[16px] font-semibold text-[#8794aa]">
                    {" "}
                    / {product.priceUnit}
                  </span>
                </>
              ) : (
                <span className="text-[20px] font-bold text-[#687792]">
                  Price on request
                </span>
              )}
            </p>
            {hasPrice && (
              <p className="mt-1 text-[13px] text-[#8794aa]">
                Indicative price – final quote depends on quantity and packaging.
              </p>
            )}

{/* Mobile: 2-column grid (quote spans both columns). sm+: original wrapped row */}
<div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
  <button
    type="button"
    onClick={openQuote}
    className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0a2e6e] px-6 text-[14.5px] font-bold text-white shadow-soft transition-colors hover:bg-[#123f91]"
  >
    Get a Quote <ArrowRight size={16} />
  </button>
  <a
    href={whatsappLink(`Hello, I would like a quote for ${product.name}.`)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#1EBE5D] sm:px-5"
  >
    <MessageCircle size={16} className="shrink-0" /> WhatsApp
  </a>
  <a
    href={`tel:${company.phoneHref}`}
    aria-label={`Call ${company.phone}`}
    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#DC2626] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#B91C1C] sm:px-5"
  >
    <Phone size={16} className="shrink-0" />
    <span className="sm:hidden">Call</span>
    <span className="hidden sm:inline">{company.phone}</span>
  </a>
</div>

            {/* trust strip */}
            <div className="mt-7 grid gap-3 rounded-[16px] border border-[#dce6f2] bg-white p-4 sm:grid-cols-3">
              {trust.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-[13.5px] font-bold text-[#18315b]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#154f7b]">
                    <Icon size={19} />
                  </span>
                  {text}
                </div>
              ))}
            </div>

            {/* applications: fills the space under the trust strip */}
            {(product.uses || []).length > 0 && (
              <div className="mt-7">
                <h2 className="text-[19px] font-extrabold tracking-tight text-[#102044]">
                  Applications &amp; industries
                </h2>
                <p className="mt-1 text-[13.5px] text-[#687792]">
                  Where {product.name} is commonly used.
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.uses.map((u, i) => (
                    <li
                      key={u}
                      className="group flex items-center gap-3 rounded-[14px] border border-[#dce6f2] bg-white px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[#154f7b]/40 hover:shadow-[0_12px_24px_rgba(20,75,150,0.1)]"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#eaf2ff] text-[13px] font-extrabold text-[#154f7b] transition-colors group-hover:bg-[#154f7b] group-hover:text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 text-[14.5px] font-bold leading-snug text-[#18315b]">
                        {u}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

{/* in-page navigation */}
<div
  ref={tabsRef}
  className="sticky top-[72px] z-30 -mx-5 mt-12 overflow-x-auto border-y border-[#dce6f2] bg-[#f8faff]/90 px-5 backdrop-blur [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
>
          <div className="flex gap-1 whitespace-nowrap py-2.5">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={activeSection === s.id ? "location" : undefined}
                className={`rounded-full px-4 py-2 text-[14px] font-bold transition-colors ${
                  activeSection === s.id
                    ? "bg-[#154f7b] text-white"
                    : "text-[#52627e] hover:bg-white hover:text-[#154f7b]"
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* overview + key features */}
        <section id="overview" className="mt-12 scroll-mt-[150px]">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div
              ref={overviewRef}
              className={shorterColumn === "overview" ? stickyColumn : ""}
            >
              <h2 className={sectionTitle}>Product overview</h2>
              <p className="mt-4 text-[15.5px] leading-[1.9] text-[#52627e]">
                {product.overview}
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.9] text-[#52627e]">
                {overviewNote}
              </p>
            </div>

            <div
              ref={featuresRef}
              className={`overflow-hidden rounded-[20px] border border-[#dce6f2] bg-white shadow-[0_18px_40px_rgba(20,75,150,0.06)] ${
                shorterColumn === "features" ? stickyColumn : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#e8f0f9] px-6 py-5">
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-tight text-[#102044]">
                    Key features
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#687792]">
                    Why customers choose this product
                  </p>
                </div>
                <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-[12px] font-bold text-[#154f7b]">
                  {features.length} highlights
                </span>
              </div>

              <ul className="divide-y divide-[#eef3fa]">
                {features.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[#f8fbff]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#154f7b] transition-colors group-hover:bg-[#154f7b] group-hover:text-white">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="text-[15px] font-semibold leading-snug text-[#18315b]">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-3 border-t border-[#e8f0f9] bg-[#fafcff] px-6 py-4">
                <span className="text-[13px] font-semibold text-[#687792]">
                  Need grade or packaging details?
                </span>
                <button
                  type="button"
                  onClick={openQuote}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#154f7b] transition-colors hover:text-[#0a2e6e]"
                >
                  Get a quote <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* applications */}
        <section id="applications" className="mt-14 scroll-mt-[150px]">
          <h2 className={sectionTitle}>Applications &amp; industries</h2>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-[1.8] text-[#52627e]">
            Where {product.name} is commonly used.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(product.uses || []).map((u, i) => (
              <div
                key={u}
                className="group relative overflow-hidden rounded-[18px] border border-[#dce6f2] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#154f7b]/40 hover:shadow-[0_18px_36px_rgba(20,75,150,0.12)]"
              >
                <span className="text-[36px] font-black leading-none text-[#154f7b]/15 transition-colors group-hover:text-[#154f7b]/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[16px] font-extrabold leading-snug text-[#102044]">
                  {u}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* specifications + supply */}
        <section id="specifications" className="mt-14 scroll-mt-[150px]">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className={specSticky}>
              <h2 className={sectionTitle}>Specifications</h2>
              <dl className="mt-4 overflow-hidden rounded-[16px] border border-[#dce6f2] bg-white">
                {(product.specifications || []).map((row, i) => (
                  <div
                    key={row.parameter}
                    className={`grid grid-cols-[40%_1fr] gap-3 px-5 py-4 text-[14.5px] ${
                      i % 2 ? "bg-[#f8faff]" : ""
                    }`}
                  >
                    <dt className="font-bold text-[#52627e]">{row.parameter}</dt>
                    <dd className="font-semibold text-[#101d3d]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={supplySticky}>
              <h2 className={`${sectionTitle} flex items-center gap-2`}>
                <Package className="text-[#154f7b]" size={24} /> Supply &amp; packaging
              </h2>
              <dl className="mt-4 overflow-hidden rounded-[16px] border border-[#dce6f2] bg-white">
                {(product.supply || []).map((row, i) => (
                  <div
                    key={row.parameter}
                    className={`grid grid-cols-[40%_1fr] gap-3 px-5 py-4 text-[14.5px] ${
                      i % 2 ? "bg-[#f8faff]" : ""
                    }`}
                  >
                    <dt className="font-bold text-[#52627e]">{row.parameter}</dt>
                    <dd className="font-semibold text-[#101d3d]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* how to order */}
        <section id="how-to-order" className="mt-14 scroll-mt-[150px]">
          <h2 className={sectionTitle}>How to order</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="relative rounded-[18px] border border-[#dce6f2] bg-white p-5"
              >
                <span className="absolute right-4 top-3 text-[32px] font-black text-[#154f7b]/10">
                  {i + 1}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf2ff] text-[#154f7b]">
                  <Icon size={24} />
                </span>
                <h3 className="mt-4 text-[16.5px] font-extrabold text-[#102044]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#52627e]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* why Guruji Colours */}
        <section className="relative mt-14 overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#0a3aa8,#0b5bf5_62%,#2f6bff)] px-6 py-10 text-white shadow-[0_34px_70px_-28px_rgba(11,91,245,0.75)] sm:px-10">
          <Molecule
            delay={-5}
            className="-bottom-16 -right-12 w-[280px] opacity-50 brightness-0 invert sm:w-[340px]"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-[26px] font-extrabold tracking-tight sm:text-[32px]">
              Why buy from Vaibhav International
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.8] text-white/80">
              A dependable source for titanium dioxide, pigments, carbon black,
              dyes and industrial chemical powders for paints, plastics, inks
              and manufacturing customers.
            </p>
          </div>
          <div className="relative mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20"
              >
                <div className="text-[28px] font-extrabold leading-none sm:text-[34px]">
                  {s.value}
                </div>
                <div className="mt-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/75">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="mt-14 scroll-mt-[150px]">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <h2 className={sectionTitle}>Frequently asked questions</h2>
              <div className="mt-4 space-y-2.5">
                {(product.faqs || []).map((f, i) => (
                  <div
                    key={f.q}
                    className="rounded-[14px] border border-[#dce6f2] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(open === i ? -1 : i)}
                      aria-expanded={open === i}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-[14.5px] font-bold text-[#101d3d]"
                    >
                      {f.q}
                      <ChevronDown
                        size={17}
                        className={`shrink-0 transition-transform ${
                          open === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open === i && (
                      <p className="px-4 pb-4 text-[14.5px] leading-[1.7] text-[#52627e]">
                        {f.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <aside className="relative h-fit overflow-hidden rounded-[22px] bg-[linear-gradient(150deg,#0a2e6e,#0b4fd1_70%,#2f6bff)] p-7 text-white shadow-[0_28px_60px_-26px_rgba(11,91,245,0.7)] lg:sticky lg:top-[150px]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/5" />

              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
                  <Headphones size={24} />
                </span>
                <h3 className="mt-5 text-[22px] font-extrabold leading-tight tracking-tight">
                  Still have questions?
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-white/80">
                  Talk to our team about grades, quantities and delivery.
                </p>

                <div className="mt-6 grid gap-2.5">
                  <a
                    href={`tel:${company.phoneHref}`}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#DC2626] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <Phone size={16} /> {company.phone}
                  </a>
                  <a
                    href={whatsappLink(`Hello, I have a question about ${product.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* closing CTA */}
        <section className="relative mt-14 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[22px] border border-[#cfe0fa] bg-white p-7 shadow-[0_18px_40px_rgba(20,75,150,0.08)] sm:flex-row sm:items-center sm:p-9">
          <Molecule delay={-7} className="-right-8 -top-8 w-[220px] opacity-60" />
          <div className="relative">
            <h2 className="text-[24px] font-extrabold tracking-tight text-[#102044] sm:text-[28px]">
              Need {product.name}?
            </h2>
            <p className="mt-1.5 text-[15.5px] text-[#52627e]">
              Send us your quantity and location for a quick quote.
            </p>
          </div>
          <button
            type="button"
            onClick={openQuote}
            className="relative inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-full bg-[#0a2e6e] px-7 text-[15px] font-bold text-white shadow-soft transition-colors hover:bg-[#123f91]"
          >
            Get a Quote <ArrowRight size={17} />
          </button>
        </section>

        {/* related */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className={sectionTitle}>Related products</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}