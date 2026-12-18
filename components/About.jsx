"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Img from "@/components/ui/Img";
import { company } from "@/lib/company";

const IMG_MAIN = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPJITiDMVfyVs_REhQZ3T3ioqbsGguDrn7X67ZWeiGaQ&s=10";
const IMG_TOP = "/about_illustration_1.webp";
const IMG_BOTTOM = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDYFzei_gHpSjNJm_Mu3IgGOu584IyNe0s08EAm-92LQ&s=10";
const MOLECULE_IMAGE = "/Animated_Flask.gif";

const profile = [
  { label: "Based in", value: "Rithala, New Delhi" },
  { label: "Business type", value: "Proprietorship" },
  { label: "Team", value: "Up to 10 people" },
  { label: "Annual turnover", value: company.turnover },
  { label: "GST", value: `Registered, January ${company.gstSince}` },
  { label: "MSME", value: "Udyam registered" },
  { label: "Supply", value: "Manufacturing, wholesale, retail" },
  { label: "Exports", value: "UK, South Africa, USA" },
];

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
    <section id="about" className="relative bg-white py-16 lg:py-24">
      <div className="mx-auto w-[min(100%_–_2rem,_1440px)] px-4 sm:px-6 lg:px-8">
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

        <Reveal direction="up" delay={0.1}>
          <div className="relative mt-20 grid gap-10 bg-brand-900 p-8 text-white sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <motion.img
              src={MOLECULE_IMAGE}
              alt=""
              aria-hidden="true"
              draggable={false}
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-32 right-28 hidden w-[96px] select-none sm:block"
            />

            <div>
              <h3 className="text-xl font-semibold">Company profile</h3>
              <dl className="mt-5">
                {profile.map((row) => (
                  <div key={row.label} className="flex items-baseline gap-3 py-2.5">
                    <dt className="shrink-0 text-[15px] text-white/70">{row.label}</dt>
                    <span
                      aria-hidden="true"
                      className="flex-1 -translate-y-[3px] border-b border-dotted border-white/30"
                    />
                    <dd className="text-right text-[15px] font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:border-l lg:border-white/15 lg:pl-16">
              <h3 className="text-xl font-semibold">What we make</h3>
              <ul className="mt-5 space-y-3.5">
                {products.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-snug">
                    <span className="mt-[7px] h-2 w-2 shrink-0 bg-[#c8921f]" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
              >
                See all products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}