"use client";

import { ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "Where can I buy titanium dioxide in India?",
    a: "You can buy titanium dioxide from Vaibhav International, a trusted supplier based in New Delhi. We supply both rutile and anatase grades and deliver across India.",
  },
  {
    q: "How much is titanium dioxide per kg in India?",
    a: "Titanium dioxide prices vary by grade, quantity and current market conditions. Share your required grade and quantity with us for the latest competitive pricing.",
  },
  {
    q: "Who manufactures titanium dioxide in India?",
    a: "Key manufacturers in India include KMML and Travancore Titanium Products. We supply both Indian-origin and imported grades from leading global producers.",
  },
  // {
  //   q: "Is Guruji Colours a titanium dioxide supplier or a manufacturer?",
  //   a: "Vaibhav International is a specialised supplier and distributor of titanium dioxide and other industrial raw materials. We are not a manufacturer.",
  // },
  // {
  //   q: "What is the difference between rutile and anatase?",
  //   a: "Rutile titanium dioxide offers higher opacity, durability and weather resistance — ideal for paints, plastics and outdoor use. Anatase is softer and commonly used for paper, textiles, rubber and delustering applications.",
  // },
  {
    q: "What is the minimum order quantity?",
    a: "Minimum order quantity depends on the grade and packaging. We support both trial quantities and bulk industrial orders. Tell us your requirement and we will confirm the MOQ.",
  },
  {
    q: "Do you deliver titanium dioxide outside Delhi?",
    a: "Yes. We deliver titanium dioxide across India. Logistics are arranged according to order size and destination.",
  },
  {
    q: "Can I get the TDS and COA before ordering?",
    a: "Yes. We provide Technical Data Sheets (TDS) and Certificate of Analysis (COA) on request before you place an order.",
  },
];

function Avatar() {
  return (
    <span className="relative mt-1 shrink-0">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6b65f] bg-gold font-serif text-[15px] font-semibold text-gold-ink shadow-[0_8px_18px_-6px_rgba(214,182,95,0.9)] ring-4 ring-white sm:h-10 sm:w-10"
      >
        V
      </span>
      {/* online dot */}
      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
    </span>
  );
}

export default function Faq() {
  return (
    // overflow-x-clip (NOT overflow-hidden) so position:sticky keeps working
    <section id="faq" className="relative isolate overflow-x-clip bg-white py-14 sm:py-20">
      <div className="pointer-events-none absolute -left-44 -top-44 z-[0] h-[300px] w-[300px] rounded-full border-[44px] border-[#e6eef9]/70 sm:h-[440px] sm:w-[440px] sm:border-[60px]" />
      <div className="pointer-events-none absolute -bottom-56 -right-44 -z-10 h-[360px] w-[360px] rounded-full border-[50px] border-[#e4edf8]/80 sm:h-[520px] sm:w-[520px] sm:border-[70px]" />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* items-start lets the left column be shorter than the right so it can stick */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-20">
          {/* LEFT: sticky title */}
          <header className="text-center lg:sticky lg:top-24 lg:text-left">
            <h2 className="font-serif text-[32px] font-semibold leading-[1.1] tracking-tight text-[#0f2a5c] sm:text-[44px]">
              Buyers ask. We answer.
            </h2>
            <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gold lg:mx-0" />
            <p className="mx-auto mt-4 max-w-[460px] text-[14.5px] leading-relaxed text-[#5b6b85] sm:text-[15.5px] lg:mx-0">
              The most common questions we get about titanium dioxide, from grades and pricing to
              delivery and paperwork.
            </p>
          </header>

          {/* RIGHT: conversation thread */}
          <div>
            <div className="flex flex-col gap-8 sm:gap-10">
              {faqs.map((f) => (
                <div key={f.q} className="flex flex-col gap-3">
                  {/* question: right aligned */}
                  <div className="flex justify-end">
                    <p className="max-w-[88%] rounded-[24px] rounded-br-[6px] bg-gradient-to-br from-[#0f3d8f] to-[#0a2e6e] px-5 py-3.5 font-serif text-[16.5px] font-semibold leading-snug text-white shadow-[0_16px_32px_-14px_rgba(10,46,110,0.65)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-0.5 sm:max-w-[80%] sm:px-6 sm:py-4 sm:text-[19px]">
                      {f.q}
                    </p>
                  </div>

                  {/* answer: left aligned */}
                  <div className="flex items-start gap-3">
                    <Avatar />
                    <div className="group relative max-w-[92%] overflow-hidden rounded-[24px] rounded-tl-[6px] border border-[#dbe6f5] bg-gradient-to-br from-white to-[#e6eef9]/70 px-5 py-4 shadow-[0_14px_30px_-20px_rgba(10,46,110,0.35)] transition-all duration-300 hover:border-[#d6b65f] hover:shadow-[0_20px_38px_-18px_rgba(10,46,110,0.4)] sm:max-w-[85%] sm:px-6 sm:py-5">
                      {/* gold accent edge */}
                      <span className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#d6b65f] to-transparent" />
                      <p className="text-[14.5px] leading-[1.75] text-[#4a5a75] sm:text-[16px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* composer-style contact bar */}
            <div className="mt-12 sm:mt-16">
              <a
                href="/contact"
                className="group flex items-center justify-between gap-4 rounded-full border border-[#d6b65f] bg-white py-2 pl-6 pr-2 shadow-[0_18px_40px_-18px_rgba(30,80,180,0.45)] transition-shadow hover:shadow-[0_22px_44px_-16px_rgba(30,80,180,0.55)]"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[14.5px] font-semibold text-[#0f2a5c] sm:text-[16px]">
                    Still have a question? Ask us directly.
                  </span>
                  <span className="block truncate text-[12.5px] text-[#5b6b85] sm:text-[13.5px]">
                    Our team will get back to you within 24 hours.
                  </span>
                </span>
                <span className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-gold px-5 text-[13.5px] font-semibold text-gold-ink sm:h-12">
                  <span className="hidden sm:inline">Contact us</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}