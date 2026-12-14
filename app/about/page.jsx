import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  Droplets,
  Factory,
  FlaskConical,
  Handshake,
  Headphones,
  Layers,
  Paintbrush,
  ShieldCheck,
  Users,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { categories } from "@/lib/products";
import { company } from "@/lib/company";
import VisionMission from "@/components/VisionMission";
import CTA from "@/components/CTA";
import Story from "@/components/Story";

export const metadata = {
  title: "About Us",
  description: "Vaibhav International is a New Delhi manufacturer of titanium dioxide, pigment powders, carbon black and industrial chemicals.",
};

const stats = [
  { icon: Factory, value: company.natureOfBusiness, label: "Nature of Business" },
  { icon: CalendarDays, value: company.gstSince, label: "GST Registered" },
  { icon: Users, value: company.employees, label: "Employees" },
  { icon: Layers, value: company.turnover, label: "Annual Turnover" },
];

const facts = [
  ["Legal status", company.legalStatus],
  ["CEO", company.ceo],
  ["Owner", company.owner],
  ["GST number", company.gst],
  ["GST registration date", company.gstDate],
  ["Udyam number", company.udyam],
  ["Additional business", "Wholesale, retail, office / sale office, warehouse / depot, supply of services"],
  ["Export markets", company.exportMarkets],
  ["Address", company.address],
];
const offerIcons = [
  FlaskConical,
  Layers,
  Droplets,
  Boxes,
  Factory,
  ShieldCheck,
  Paintbrush,
  Handshake,
];

const values = [
  {
    icon: ShieldCheck,
    title: "Quality first",
    text: "Carefully sourced grades, matched to your application.",
  },
  {
    icon: FlaskConical,
    title: "Wide range, one supplier",
    text: "Titanium dioxide, pigments, carbon black, minerals and polymer additives from one supplier.",
  },
  {
    icon: Handshake,
    title: "Built on trust",
    text: "A GST and Udyam registered business based in Rohini, New Delhi.",
  },
  {
    icon: Headphones,
    title: "Responsive support",
    text: "From grade selection to quotation and delivery, our team is a call, WhatsApp or email away.",
  },
];


const offerImages = {
  "titanium-dioxide": "/offers/ti.webp",
  "anatase-titanium": "/offers/anatese.webp",
  "titanium-dioxide-rutile": "/offers/ti.webp", // swap in a rutile image when you have one
  "pigment-powder": "/offers/pb.webp",
  "carbon-black": "/offers/cb.webp",
  "chemical-powder": "/offers/cp.webp",
  "solvent-dyes": "/offers/sd.webp",
  "oxide-powder": "/offers/ox.webp",
  "cationic-dyes": "/offers/cd.webp",
};

export default function AboutPage() {
  return (
    <div className="bg-[#f8faff] text-[#101d3d]">
      <PageHero
        eyebrow="Who we are"
        title="About"
        highlight="Us"
        description="Delivering quality, driving innovation and building trust – chemical solutions for industry, supplied from New Delhi."
        bannerImage="/about_banner_t.webp"
      />

      {/* Intro */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative overflow-hidden rounded-[22px] border border-[#dce6f2] bg-white p-3 shadow-[0_18px_40px_rgba(20,75,150,0.08)]">
            <img
              src="/images/hero.webp"
              alt="Chemical plant with titanium dioxide and pigment powders"
              loading="lazy"
              className="h-full max-h-[460px] w-full rounded-[16px] object-cover"
            />
          </div>
          <div>
            <h2 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#102044] sm:text-[38px]">
              Manufacturer based in{" "}
              <span className="text-[#154f7b]">Rithala, New Delhi</span>
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-[1.8] text-[#52627e] sm:text-[17px]">
              <p className="font-medium leading-[1.7]">
                {company.name} is a manufacturer based in Rithala, New Delhi. Our products include
                titanium dioxide (rutile and anatase), OB1 optical brightener powder, pigment powder, carbon black,
                dolomite and calcite powder, and ethylene vinyl acetate.
              </p>
              <p className="font-medium leading-[1.7]">
                We are a proprietorship firm, GST registered since {company.gstDate}, and our export markets include the
                {" "}{company.exportMarkets.replace(" and more", "")} and others.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-gold px-5 text-[12px] font-bold text-gold-ink transition-colors hover:brightness-105"
              >
                Explore Products <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-gold bg-white px-5 text-[12px] font-bold text-gold-deep transition-all hover:border-gold-bright hover:bg-gold-soft"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-[15px] border border-[#dce6f2] bg-white p-5 text-center shadow-[0_5px_20px_rgba(20,55,100,0.035)]"
            >
              <Icon size={22} className="mx-auto text-[#154f7b]" />
              <dd className="mt-3 text-[30px] font-extrabold tracking-[-0.03em] text-[#0c2452]">{value}</dd>
              <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8794aa]">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Company facts */}
      <section className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 lg:px-10">
        <h2 className="mb-5 text-[28px] font-extrabold tracking-[-0.035em] text-[#102044] sm:text-[34px]">
          Company facts
        </h2>
        <dl className="grid gap-x-10 rounded-[18px] border border-[#dce6f2] bg-white px-6 py-2 md:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b border-[#e6eef9] py-4">
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8794aa]">{label}</dt>
              <dd className="mt-1 break-words text-[15px] font-semibold text-[#101d3d]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-8 max-w-xl">
          <div className="mb-2 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#154f7b]">
            <ShieldCheck size={14} /> Why customers choose us
          </div>
          <h2 className="text-[28px] font-extrabold tracking-[-0.035em] text-[#102044] sm:text-[34px]">
            What we stand for
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-[18px] border border-[#e0e9f5] bg-white p-6 shadow-[0_5px_18px_rgba(18,55,105,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8d2f7] hover:shadow-[0_18px_38px_rgba(20,75,150,0.11)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf2ff] text-[#154f7b]">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 text-[16px] font-extrabold tracking-[-0.02em] text-[#101d3d] ">{title}</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#687792] font-medium leading-[1.7]">{text}</p>
            </article>
          ))}
        </div>
      </section>

<section className="relative mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-10">
  {/* soft dotted texture behind the section */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-5 inset-y-0 -z-10 rounded-[28px] opacity-60 sm:inset-x-8 lg:inset-x-10"
    style={{
      backgroundImage: "radial-gradient(#c9d8ee 1px, transparent 1px)",
      backgroundSize: "20px 20px",
      maskImage: "linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)",
      WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)",
    }}
  />

  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <div className="mb-2 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#154f7b]">
        <span className="h-px w-8 bg-[#154f7b]" /> Our range
      </div>
      <h2 className="text-[26px] font-extrabold tracking-[-0.035em] text-[#102044] sm:text-[32px]">
        What we offer
      </h2>
    </div>
    <p className="max-w-md text-[16px] leading-[1.7] text-[#687792] font-medium leading-[1.7]" >
      Titanium dioxide, pigments, carbon black, minerals and polymers –
      matched to your grade, volume and price.
    </p>
  </div>

  <div className="grid gap-4 lg:grid-cols-12">
   {/* Feature image panel */}
<div className="relative min-h-[240px] overflow-hidden rounded-[20px] lg:sticky lg:top-[100px] lg:col-span-5 lg:h-[calc(100vh-130px)] lg:max-h-[640px] lg:min-h-[460px] lg:self-start">
      <img
        src="/base_hero_banner_.webp"
        alt="Chemical plant with titanium dioxide and pigment powders"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,20,44,0.92)_0%,rgba(9,20,44,0.55)_38%,rgba(9,20,44,0)_70%)]" />

      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="absolute right-4 top-4 h-20 w-20 text-white/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M30 100 55 60 95 70 112 32M55 60 48 22M95 70 105 108" strokeLinecap="round" />
        <circle cx="30" cy="100" r="9" fill="rgba(255,255,255,0.15)" />
        <circle cx="55" cy="60" r="12" fill="rgba(255,255,255,0.15)" />
        <circle cx="95" cy="70" r="9" fill="rgba(255,255,255,0.15)" />
        <circle cx="112" cy="32" r="6" />
        <circle cx="48" cy="22" r="6" />
        <circle cx="105" cy="108" r="7" />
      </svg>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          Our product range
        </span>
        <h3 className="mt-2.5 max-w-xs text-[20px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[22px]">
          One supplier for every grade you need
        </h3>
        <Link
          href="/products"
          className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-[10px] bg-white px-4 text-[12px] font-bold text-gold-deep transition-colors hover:bg-gold-soft"
        >
          View all products <ArrowRight size={15} />
        </Link>
      </div>
    </div>

<ul className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:col-span-7">
  {categories.map((category, i) => {
    const Icon = offerIcons[i % offerIcons.length];
    const isLonelyLast = i === categories.length - 1 && i % 2 === 0;

    const rows = Math.ceil(categories.length / 2);
    const row = Math.floor(i / 2);
    const col = i % 2;

    // grow toward the neighbours: left if right column, up if last row
    const expandLeft = col === 1;
    const expandUp = rows > 1 && row === rows - 1;
    const anchorX = expandLeft ? "sm:right-0" : "sm:left-0";
    const anchorY = expandUp ? "sm:bottom-0" : "sm:top-0";
const grow = isLonelyLast
  ? "sm:hover:h-[calc(200%_+_12px)]"
  : "sm:hover:w-[calc(200%_+_12px)] sm:hover:h-[calc(200%_+_12px)]";

    return (
   <li
  key={category.id}
  className={`relative min-h-[110px] sm:min-h-[150px] ${isLonelyLast ? "sm:col-span-2" : ""}`}
>
        <Link
          href={`/products?category=${category.id}`}
          style={{
            background: "linear-gradient(145deg, #ffffff 0%, #f1f3f6 50%, #dde1e8 100%)",
          }}
          className={`group isolate flex h-full w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#d5dae2] p-4 shadow-[0_8px_20px_rgba(30,40,60,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-500 ease-out [contain:paint] hover:z-30 hover:border-transparent hover:shadow-[0_24px_48px_rgba(15,35,80,0.25)] sm:absolute ${anchorX} ${anchorY} ${grow}`}
        >
          {/* decorative layers, clipped in one wrapper */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] [transform:translateZ(0)]"
          >
          
<img
  src={offerImages[category.id] ?? "/offers/ti.webp"}
  alt={`${category.label} industrial materials`}
  loading="lazy"
  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
/>

            <span className="absolute inset-0 bg-[linear-gradient(160deg,rgba(197, 197, 197, 0.78),rgba(11,23,48,0.92))] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <Icon
              size={96}
              strokeWidth={1.25}
              className="absolute -bottom-5 -right-3 text-[#5b6578]/[0.12] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:text-white/10"
            />
            <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 opacity-0 blur-sm transition-all duration-[900ms] ease-out group-hover:left-[130%] group-hover:opacity-100" />
            <span className="absolute bottom-0 left-0 h-[3px] w-10 bg-[#4d8dff] transition-all duration-500 ease-out group-hover:w-full" />
          </span>

          {/* top row */}
          <div className="relative z-10 flex items-start justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#2f86ff,#154f7b)] text-white shadow-[0_6px_14px_rgba(8,102,245,0.3)] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-white/15 group-hover:shadow-none">
              <Icon size={20} />
            </span>
            <span className="rounded-full border border-[#cfd5de] bg-white/80 px-2 py-0.5 text-[11px] font-bold tabular-nums tracking-[0.08em] text-[#6b7587] transition-all duration-500 group-hover:border-white/30 group-hover:bg-white/10 group-hover:text-white/80">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          {/* bottom row */}
          <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
            <div>
              <span className="block text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-[#101d3d] transition-colors duration-500 group-hover:text-[#101d3d] sm:group-hover:text-[20px]">
                {category.label}
              </span>
              <span className="mt-1 block h-4 translate-y-2 overflow-hidden text-[11px] font-bold uppercase tracking-[0.12em] text-[#8fb8ff] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                Explore range
              </span>
            </div>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-gold-ink shadow-[0_4px_10px_rgba(176,125,36,0.35)] transition-all duration-500 group-hover:translate-x-1 group-hover:bg-white group-hover:bg-none group-hover:text-gold-deep">
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </div>
        </Link>
      </li>
    );
  })}
</ul>
  </div>
</section>


      <Story />
      <VisionMission />
      <CTA />
    </div>
  );
}
