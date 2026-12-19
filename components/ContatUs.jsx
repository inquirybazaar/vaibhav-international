"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { company } from "@/lib/company";
import { categories } from "@/lib/products";

const CONTACT = {
  phone: "+91 82873 26940",
  email: "vaibhavinternational@gmail.com",
  address: company.address,
};

// Keyless Google Maps embed, driven by the address. For an exact pin, paste the
// src from Google Maps > Share > Embed a map and use it here instead.
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed`;

const INFO = [
  { icon: Phone, label: "Call us", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email us", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: "Visit us", value: CONTACT.address },
];

const EMPTY = { name: "", email: "", phone: "", company: "", product: "", message: "" };

const fieldBase =
  "w-full rounded-[14px] border border-[#dbe6f5] bg-white px-4 text-[15px] text-[#0f2a5c] outline-none transition placeholder:text-[#8da0b8] focus:border-[#0a2e6e] focus:ring-2 focus:ring-[#0a2e6e]/15";

function Field({ label, id, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-[#0f2a5c]">
        {label}
        {required && <span className="text-[#c8921f]"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactUs() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      /* TODO: point this at your own endpoint (API route, Formspree, email service, ...) */
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#f6faff]">
      <div className="relative mx-auto max-w-[1840px] px-5 py-12 sm:px-[5%] sm:py-16 lg:px-[5.5%] lg:py-20">
        {/* ---------- heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[760px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm sm:px-4 sm:py-2 sm:text-[13px]">
            <MessageSquare className="h-4 w-4 text-[#c8921f]" />
            Contact Us
          </span>
          <h2 className="mt-4 text-balance font-serif text-[28px] font-semibold leading-[1.15] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] lg:text-[clamp(34px,3.2vw,52px)]">
            Let&apos;s Talk About
            <em className="block font-medium italic text-[#c8921f]">Your Requirement</em>
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-[#52667d] sm:text-[16px]">
            Tell us what you need and our team will get back to you with specifications, availability and a quote.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* ---------- info panel ---------- */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col overflow-hidden rounded-[24px] bg-gradient-to-b from-[#0f3d92] to-[#0a2a63] p-6 text-white shadow-[0_24px_50px_-24px_rgba(10,46,110,0.7)] sm:p-8"
          >
            <div className="h-[2px] w-10 rounded-full bg-[#d6b86b]/80" />
            <h3 className="mt-4 font-serif text-[24px] font-semibold leading-[1.15] sm:text-[30px]">
              Get in touch
            </h3>
            <p className="mt-2 max-w-[420px] text-[14px] leading-[1.7] text-white/75">
              Looking for a specific grade or a product that isn&apos;t listed? Ask us and we will source it for you.
            </p>

            <ul className="mt-7 space-y-5">
              {INFO.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#d6b65f] transition group-hover:bg-[#d6b65f] group-hover:text-[#0a2e6e]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white/60">
                        {label}
                      </span>
                      <span className="mt-0.5 block break-words text-[15px] font-medium leading-snug text-white">
                        {value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="group flex items-start gap-4">
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-start gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* ---------- map ---------- */}
            <div className="mt-7 flex-1 overflow-hidden rounded-[18px] border border-white/15 bg-white/5 shadow-inner">
              <iframe
                title="Our location on Google Maps"
                src={MAP_SRC}
                className="block h-[260px] w-full border-0 sm:h-[300px] lg:h-full lg:min-h-[260px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.aside>

          {/* ---------- form ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[24px] border border-[#dbe6f5] bg-white p-5 shadow-[0_16px_32px_-18px_rgba(30,80,180,0.45)] sm:p-8"
          >
            {status === "sent" ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#c8921f]" strokeWidth={1.5} />
                <p className="mt-4 font-serif text-[24px] font-semibold text-[#0f2a5c]">Thank you!</p>
                <p className="mt-2 max-w-[360px] text-[14.5px] leading-[1.7] text-[#52667d]">
                  We have received your enquiry and will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-gold bg-white px-6 py-2.5 text-[14px] font-semibold text-gold-deep transition hover:bg-gold-soft"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Full name" id="c-name" required>
                  <input
                    id="c-name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    autoComplete="name"
                    placeholder="Your name"
                    className={`${fieldBase} h-12`}
                  />
                </Field>

                <Field label="Email" id="c-email" required>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={`${fieldBase} h-12`}
                  />
                </Field>

                <Field label="Phone" id="c-phone">
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    autoComplete="tel"
                    placeholder="+91 00000 00000"
                    className={`${fieldBase} h-12`}
                  />
                </Field>

                <Field label="Company" id="c-company">
                  <input
                    id="c-company"
                    value={form.company}
                    onChange={update("company")}
                    autoComplete="organization"
                    placeholder="Company name"
                    className={`${fieldBase} h-12`}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Product interest" id="c-product">
                    <select
                      id="c-product"
                      value={form.product}
                      onChange={update("product")}
                      className={`${fieldBase} h-12 appearance-none`}
                    >
                      <option value="">Select a category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.label}>
                          {c.label}
                        </option>
                      ))}
                      <option value="Other">Other / not listed</option>
                    </select>
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Message" id="c-message" required>
                    <textarea
                      id="c-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Tell us the product, grade, quantity and any other details…"
                      className={`${fieldBase} resize-y py-3`}
                    />
                  </Field>
                </div>

                {status === "error" && (
                  <p role="alert" className="text-[13.5px] font-medium text-red-600 sm:col-span-2">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex w-full items-center justify-between gap-4 rounded-full border border-[#d3b76e] bg-gold py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold text-gold-ink shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px]"
                  >
                    {status === "sending" ? "Sending…" : "Send Message"}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-deep">
                      {status === "sending" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}