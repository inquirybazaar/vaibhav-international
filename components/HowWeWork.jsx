"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardList,
  FlaskConical,
  MessageSquareQuote,
  PackageCheck,
  Truck,
  Workflow,
} from "lucide-react";

const steps = [
  {
    title: "Share Your Requirement",
    desc: "Tell us the product, grade, quantity and application. Call, email or send an enquiry.",
    icon: ClipboardList,
  },
  {
    title: "Grade Selection",
    desc: "Our team helps match the right grade to your paint, plastic, ink or rubber system.",
    icon: FlaskConical,
  },
  {
    title: "Quotation & Samples",
    desc: "Receive a clear quotation, with samples where needed, so you can approve before you order.",
    icon: MessageSquareQuote,
  },
  {
    title: "Order & Packing",
    desc: "We confirm the order, check the material and pack it securely for transport.",
    icon: PackageCheck,
  },
  {
    title: "Delivery & Support",
    desc: "Your order is dispatched to your site, and we stay available for repeat orders and queries.",
    icon: Truck,
  },
];

function Step({ step, index }) {
  const Icon = step.icon;
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="relative flex gap-4 pb-8 last:pb-0 lg:block lg:pb-0 lg:text-center"
    >
      {/* mobile: vertical connector line */}
      {index < steps.length - 1 && (
        <span
          aria-hidden="true"
          className="absolute left-[27px] top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-[#d6b86b] to-[#b3c8e6] lg:hidden"
        />
      )}

      {/* icon bubble */}
      <div className="relative z-10 shrink-0 lg:mx-auto lg:w-fit">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d6b65f] bg-[#0a2e6e] text-white shadow-[0_14px_28px_-12px_rgba(30,80,180,0.6)] lg:h-20 lg:w-20">
          <Icon className="h-6 w-6 lg:h-8 lg:w-8" strokeWidth={1.5} />
        </span>
        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#d6b65f] text-[11px] font-bold text-[#0a2e6e] lg:-right-2 lg:-top-2 lg:h-7 lg:w-7 lg:text-[12px]">
          {index + 1}
        </span>
      </div>

      <div className="min-w-0 flex-1 pt-1 lg:mt-5 lg:pt-0">
        <h3 className="font-serif text-[19px] font-semibold leading-[1.2] text-[#0f2a5c] lg:text-[20px]">
          {step.title}
        </h3>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52667d] lg:mx-auto lg:max-w-[240px]">
          {step.desc}
        </p>
      </div>
    </motion.li>
  );
}

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="relative isolate overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[320px] w-[320px] rounded-full opacity-60 blur-3xl sm:h-[460px] sm:w-[460px]"
        style={{ background: "radial-gradient(circle, #e1effb 0%, rgba(225,239,251,0) 70%)" }}
      />

      <div className="relative mx-auto max-w-[1760px] px-4 py-10 sm:px-[5%] sm:py-10 lg:px-[5.5%] lg:py-16">
        {/* ---------- heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[760px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm sm:px-4 sm:py-2 sm:text-[13px]">
            <Workflow className="h-4 w-4 text-[#c8921f]" />
            How We Work
          </span>

          <h2 className="mt-4 text-balance font-serif text-[26px] font-semibold leading-[1.18] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] sm:leading-[1.1] lg:text-[clamp(34px,3.2vw,52px)]">
            A Simple Process,
            <em className="block font-medium italic text-[#c8921f]">From Enquiry to Delivery</em>
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] leading-[1.65] text-[#52667d] sm:text-[16px]">
            Five clear steps so you always know what happens next.
          </p>
        </motion.div>

        {/* ---------- steps ---------- */}
        <div className="relative mx-auto mt-10 max-w-[520px] sm:mt-14 lg:max-w-none">
          {/* desktop: horizontal connector behind the icons */}
          <span
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-gradient-to-r from-[#d6b86b] via-[#b3c8e6] to-[#d6b86b] lg:block"
          />
          <ol className="relative grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
            {steps.map((s, i) => (
              <Step key={s.title} step={s} index={i} />
            ))}
          </ol>
        </div>

        {/* ---------- CTA ---------- */}
        <div className="mt-10 flex justify-center sm:mt-14">
          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-between gap-4 rounded-full border border-[#d3b76e] bg-gold py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold text-gold-ink shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:brightness-105 sm:w-auto sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px]"
          >
            Start Your Enquiry
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-deep transition group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}