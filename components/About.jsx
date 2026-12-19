"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Factory,
  FileCheck2,
  FlaskConical,
  Globe,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Img from "@/components/ui/Img";
import { company } from "@/lib/company";

const IMG_MAIN = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPJITiDMVfyVs_REhQZ3T3ioqbsGguDrn7X67ZWeiGaQ&s=10";
const IMG_TOP = "/about_illustration_1.webp";
const IMG_BOTTOM = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDYFzei_gHpSjNJm_Mu3IgGOu584IyNe0s08EAm-92LQ&s=10";
 
/* key facts: big tiles */
const stats = [
  { icon: MapPin, label: "Based in", value: "Rithala, New Delhi" },
  { icon: Briefcase, label: "Business type", value: "Proprietorship" },
  { icon: Users, label: "Team", value: "Up to 10 people" },
  { icon: IndianRupee, label: "Annual turnover", value: company.turnover },
];

/* compliance + what we do: compact rows */
const credentials = [
  { icon: FileCheck2, label: "GST", value: `Registered, January ${company.gstSince}` },
  { icon: BadgeCheck, label: "MSME", value: "Udyam registered" },
  { icon: Factory, label: "Supply", value: "Manufacturing, wholesale, retail" },
];

const exportsTo = ["UK", "South Africa", "USA"];

const products = [
  "Titanium dioxide",
  "OB1 optical brightener powder",
  "Pigment powder",
  "Carbon black",
  "Dolomite and calcite powder",
  "Ethylene vinyl acetate",
];

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative bg-white py-10 lg:py-14">
            <div className="relative mx-auto max-w-[1840px] px-2 pb-12 pt-8 sm:px-[3%] sm:pb-14 sm:pt-10 lg:px-[3.5%] lg:pt-[3%]">
                  <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]">
                <FlaskConical className="h-4 w-4 text-[#c8921f]" />
               About Us
              </span>
              <span className="hidden h-px w-24 bg-brand-700 sm:block" />
            </div>
        {/* Top: text left, image collage right */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="up" className="lg:col-span-5">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-tight text-brand-900 lg:text-[2.6vw]">
              Industrial chemicals and powders, made in Rithala, New Delhi
            </h2>
            <p className="mt-6 max-w-[56ch] leading-[1.75] text-brand-900/80">
              <strong className="font-semibold text-brand-900">{company.name}</strong> manufactures
              and supplies the raw materials that plastics, paints, coatings and paper makers rely
              on. We sell wholesale and retail, and ship to customers in the UK, South Africa and
              the USA.
            </p>
            <Link
              href="/about"
              className="btn-primary mt-8 !gap-3 !rounded-full !px-9 !py-4 !text-[16px]"
            >
              Read our story <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:col-span-7">
            <div className="relative h-[340px] sm:h-[440px] lg:h-[500px]">
              {/* offset backing block */}
              <div className="absolute right-0 top-10 h-[86%] w-[72%] rounded-br-[90px] bg-brand-100" />

              {/* main image */}
              <div className="absolute right-[6%] top-0 h-[88%] w-[68%] overflow-hidden rounded-tl-[90px] rounded-br-[90px] shadow-[0_24px_50px_rgba(10,40,80,0.18)]">
                <Img
                  src={IMG_MAIN}
                  alt="Chemical processing plant"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* top-left small image */}
              <div className="absolute left-0 top-[6%] h-[32%] w-[24%] overflow-hidden rounded-xl border-4 border-white shadow-lg">
                <Img
                  src={IMG_TOP}
                  alt="Vaibhav International"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* bottom-left image, overlaps main */}
              <div className="absolute bottom-0 left-[8%] h-[40%] w-[34%] overflow-hidden rounded-xl border-4 border-white shadow-lg">
                <Img
                  src={IMG_BOTTOM}
                  alt="Chemical powders and laboratory glassware"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* GST badge */}
              <div className="absolute bottom-0 right-0 bg-brand-900 px-6 py-4 text-white">
                <p className="text-[13px] leading-tight text-white/75">GST registered since</p>
                <p className="font-serif text-[40px] font-semibold leading-none">
                  {company.gstSince}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ---------------- company profile panel ---------------- */}
        <Reveal direction="up" delay={0.1}>
          <div className="relative mt-24">
            {/* decorative layer is clipped; the flask is not, so it can overhang the top edge */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl bg-brand-900">
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
                  backgroundSize: "22px 22px",
                }}
              />
              <div className="absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full bg-[#2b6aa3]/30 blur-3xl" />
              <div className="absolute -bottom-32 right-0 h-[320px] w-[460px] rounded-full bg-[#c8921f]/15 blur-3xl" />
            </div>

             
            <div className="relative grid gap-10 p-6 text-white sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
              {/* ---------- left: company profile ---------- */}
              <div className="lg:col-span-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#e6b84d]">
                  At a glance
                </p>
                <h3 className="mt-2 font-serif text-[28px] font-semibold leading-tight sm:text-[32px]">
                  Company profile
                </h3>

                {/* key facts */}
                <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {stats.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-[#c8921f]/50 hover:bg-white/[0.08]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c8921f]/15 text-[#e6b84d] transition group-hover:bg-[#c8921f] group-hover:text-brand-900">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[12px] uppercase tracking-wider text-white/60">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-[16px] font-semibold leading-snug">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                {/* credentials */}
                <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                  {credentials.map(({ icon: Icon, label, value }) => (
                    <li
                      key={label}
                      className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-[#e6b84d]" strokeWidth={1.8} />
                      <span className="w-16 shrink-0 text-[14px] text-white/60">{label}</span>
                      <span className="text-[15px] font-semibold">{value}</span>
                    </li>
                  ))}
                </ul>

                {/* exports */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-2 text-[14px] text-white/60">
                    <Globe className="h-[18px] w-[18px] text-[#e6b84d]" strokeWidth={1.8} />
                    Exports to
                  </span>
                  {exportsTo.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[14px] font-medium"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* ---------- right: what we make ---------- */}
              <div className="lg:col-span-5">
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#e6b84d]">
                    Our range
                  </p>
                  <h3 className="mt-2 font-serif text-[28px] font-semibold leading-tight sm:text-[32px]">
                    What we make
                  </h3>

                  <ul className="mt-6">
                    {products.map((p, i) => (
                      <li
                        key={p}
                        className="group flex items-center gap-4 border-b border-white/10 py-3.5 last:border-b-0"
                      >
                        <span className="w-7 shrink-0 font-serif text-[15px] text-[#e6b84d]/80">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-[15.5px] leading-snug transition group-hover:translate-x-1">
                          {p}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 -translate-x-1 text-[#e6b84d] opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/products"
                    className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#c8921f] py-1.5 pl-6 pr-1.5 text-[15px] font-semibold text-brand-900 transition hover:bg-[#d9a232]"
                  >
                    See all products
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-900 transition group-hover:translate-x-0.5">
                      <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}