"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";


function ClipboardIcon() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="cb-board" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f7de0" />
          <stop offset="1" stopColor="#123f9c" />
        </linearGradient>
        <linearGradient id="cb-pencil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2e08f" />
          <stop offset="1" stopColor="#b8932a" />
        </linearGradient>
      </defs>
      <rect x="18" y="16" width="70" height="92" rx="10" fill="url(#cb-board)" />
      <rect x="26" y="26" width="54" height="74" rx="5" fill="#f4f8ff" />
      <rect x="40" y="8" width="26" height="16" rx="5" fill="#8a97aa" />
      <rect x="46" y="12" width="14" height="6" rx="3" fill="#dfe6f0" />
      {[40, 58, 76].map((y) => (
        <g key={y}>
          <path
            d={`M32 ${y} l4 4 l8 -9`}
            stroke="#c9a227"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="50" y={y - 5} width="26" height="4" rx="2" fill="#b9c8de" />
          <rect x="50" y={y + 2} width="18" height="3.5" rx="1.75" fill="#d3ddec" />
        </g>
      ))}
      <g transform="rotate(38 92 56)">
        <rect x="84" y="20" width="16" height="62" rx="3" fill="url(#cb-pencil)" />
        <rect x="84" y="20" width="16" height="10" rx="3" fill="#ff8a8a" />
        <path d="M84 82 L92 100 L100 82 Z" fill="#f6d9a8" />
        <path d="M89 94 L92 100 L95 94 Z" fill="#2b3a55" />
      </g>
    </svg>
  );
}

function FlaskIcon() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="fl-liq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#38a6ff" />
          <stop offset="1" stopColor="#1546d6" />
        </linearGradient>
      </defs>
      <path
        d="M46 10 h28 v8 h-4 v26 l30 52 a9 9 0 0 1 -8 14 H28 a9 9 0 0 1 -8 -14 l30 -52 V18 h-4 Z"
        fill="#e8f1fb"
        stroke="#b8cde6"
        strokeWidth="2"
      />
      <path
        d="M36 72 q12 -8 24 0 t24 0 l10 20 a9 9 0 0 1 -8 14 H34 a9 9 0 0 1 -8 -14 Z"
        fill="url(#fl-liq)"
      />
      <circle cx="48" cy="86" r="4" fill="#bfe4ff" />
      <circle cx="66" cy="94" r="3" fill="#bfe4ff" />
      <circle cx="76" cy="82" r="2.5" fill="#bfe4ff" />
      <circle cx="58" cy="76" r="2" fill="#bfe4ff" />
      <rect x="42" y="8" width="36" height="6" rx="3" fill="#cfdcec" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ch-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f8cf0" />
          <stop offset="1" stopColor="#0b3bb0" />
        </linearGradient>
        <linearGradient id="ch-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2e08f" />
          <stop offset="1" stopColor="#b8932a" />
        </linearGradient>
      </defs>
      <path
        d="M70 40 h30 a16 16 0 0 1 16 16 v14 a16 16 0 0 1 -16 16 h-4 l6 16 l-20 -16 h-12 a16 16 0 0 1 -16 -16 V56 a16 16 0 0 1 16 -16 Z"
        fill="url(#ch-gold)"
      />
      <path
        d="M34 14 h40 a20 20 0 0 1 20 20 v14 a20 20 0 0 1 -20 20 H52 l-22 16 l4 -16 a20 20 0 0 1 -14 -20 V34 a20 20 0 0 1 20 -20 Z"
        fill="url(#ch-blue)"
      />
      <circle cx="38" cy="42" r="6" fill="#fff" />
      <circle cx="56" cy="42" r="6" fill="#fff" />
      <circle cx="74" cy="42" r="6" fill="#fff" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="bx-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6c75a" />
          <stop offset="1" stopColor="#b8932a" />
        </linearGradient>
        <linearGradient id="bx-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9bb4a" />
          <stop offset="1" stopColor="#a8851f" />
        </linearGradient>
      </defs>
      <path d="M10 44 L38 24 L62 36 L36 56 Z" fill="#f0d8a8" />
      <path d="M62 36 L90 22 L112 40 L84 54 Z" fill="#f4e2bb" />
      <path d="M10 44 L36 56 V102 L10 88 Z" fill="url(#bx-side)" />
      <path d="M36 56 L84 54 V100 L36 102 Z" fill="url(#bx-front)" />
      <path d="M84 54 L112 40 V86 L84 100 Z" fill="url(#bx-side)" />
      <path d="M50 30 L70 20 L84 28 L64 38 Z" fill="#fff" opacity=".85" />
      <circle cx="90" cy="86" r="17" fill="#1f63d8" stroke="#fff" strokeWidth="3" />
      <path
        d="M81 86 l7 7 l12 -14"
        stroke="#fff"
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 140 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="tr-cab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7ff0" />
          <stop offset="1" stopColor="#0b3bb0" />
        </linearGradient>
      </defs>
      <g stroke="#d4af37" strokeWidth="4" strokeLinecap="round">
        <path d="M6 44 h24" />
        <path d="M14 56 h22" />
        <path d="M4 68 h26" />
      </g>
      <rect x="38" y="30" width="64" height="48" rx="6" fill="#eef2f8" />
      <rect x="38" y="30" width="64" height="8" rx="4" fill="#dbe3ef" />
      <path d="M102 42 h16 l14 18 v18 h-30 Z" fill="url(#tr-cab)" />
      <path d="M108 48 h8 l9 12 h-17 Z" fill="#cfe4ff" />
      <rect x="36" y="76" width="96" height="8" rx="3" fill="#0b3bb0" />
      <g>
        <circle cx="56" cy="88" r="12" fill="#1c2f6e" />
        <circle cx="56" cy="88" r="5" fill="#dfe6f2" />
        <circle cx="114" cy="88" r="12" fill="#1c2f6e" />
        <circle cx="114" cy="88" r="5" fill="#dfe6f2" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

const steps = [
  {
    title: ["Share Your", "Requirement"],
    desc: "Tell us the product, grade, quantity and application. Call, email or send an enquiry.",
    Art: ClipboardIcon,
  },
  {
    title: ["Grade", "Selection"],
    desc: "Our team helps match the right grade to your paint, plastic, ink or rubber system.",
    Art: FlaskIcon,
  },
  {
    title: ["Quotation &", "Samples"],
    desc: "Receive a clear quotation, with samples where needed, so you can approve before you order.",
    Art: ChatIcon,
  },
  {
    title: ["Order &", "Packing"],
    desc: "We confirm the order, check the material and pack it securely for transport.",
    Art: BoxIcon,
  },
  {
    title: ["Delivery &", "Support"],
    desc: "Your order is dispatched to your site and we stay available for post-order and qualitative support.",
    Art: TruckIcon,
  },
];

const HEX = "polygon(50% 0%, 100% 14%, 100% 84%, 50% 100%, 0% 84%, 0% 14%)";
const GOLD = "#d4af37";

/* Dotted arc that sweeps over each card, with a dot at either end */
function Arc() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 top-[4px] hidden h-[100px] w-full lg:block"
    >
      <path
        d="M3 96 C 20 30, 80 4, 150 4 C 220 4, 280 30, 297 96"
        fill="none"
        stroke="#3b82e6"
        strokeWidth="1.4"
        strokeDasharray="2 4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* Navy ribbon + white chevron bubble that links two cards */
function Connector() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-[46px] top-[134px] z-20 hidden h-[62px] w-[92px] lg:block"
    >
      <svg viewBox="0 0 92 62" className="h-full w-full">
        <defs>
          <linearGradient id="rb-navy" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0d3a9a" />
            <stop offset="1" stopColor="#12408f" />
          </linearGradient>
          <linearGradient id="rb-orange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d4af37" />
            <stop offset="1" stopColor="#f2e08f" />
          </linearGradient>
        </defs>
        <path d="M0 8 Q46 -6 92 8 L92 34 Q46 64 0 34 Z" fill="url(#rb-orange)" />
        <path d="M0 6 Q46 -8 92 6 L92 26 Q46 52 0 26 Z" fill="url(#rb-navy)" />
      </svg>
      <span className="absolute left-1/2 top-[6px] flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-[0_3px_8px_rgba(10,46,110,0.35)]">
        <ChevronRight className="h-4 w-4 text-[#1a5fd0]" strokeWidth={3} />
      </span>
    </div>
  );
}

/* Number badge pinned on the hexagon apex, with a white halo ring */
function NumberBadge({ n }) {
  return (
    <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2">
      <span className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white shadow-[0_8px_18px_rgba(8,40,107,0.28)]">
        {/* soft gold glow behind the badge */}
        <span
          aria-hidden="true"
          className="absolute -inset-1 -z-10 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.45),transparent_70%)]"
        />
        <span
          className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-[3px] text-[20px] font-extrabold tracking-wide text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.25)] transition-transform duration-300 motion-safe:group-hover:scale-105"
          style={{
            borderColor: GOLD,
            backgroundImage: "linear-gradient(160deg,#2a63d0,#08286b)",
          }}
        >
          {String(n).padStart(2, "0")}
        </span>
      </span>
    </div>
  );
}

/* Icon medallion: gives the artwork a clean stage inside the narrow apex */
function IconMedallion({ Art }) {
  return (
    <div className="relative mx-auto flex h-[112px] w-[112px] items-center justify-center">
      {/* dashed orbit ring, turns gently on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#9ec0f0] transition-transform duration-700 motion-safe:group-hover:rotate-90"
      />
      {/* medallion disc */}
      <span
        aria-hidden="true"
        className="absolute inset-[9px] rounded-full border-2 border-white shadow-[0_10px_18px_rgba(20,60,140,0.18),inset_0_-6px_10px_rgba(59,130,230,0.12)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 35% 28%, #ffffff 0%, #eaf2fd 60%, #d8e7fa 100%)",
        }}
      />
      {/* little gold sparkle dot */}
      <span
        aria-hidden="true"
        className="absolute right-[6px] top-[10px] h-[9px] w-[9px] rounded-full shadow-[0_0_0_3px_rgba(212,175,55,0.25)]"
        style={{ backgroundColor: GOLD }}
      />
      <div className="relative h-[70px] w-[78px] drop-shadow-[0_6px_6px_rgba(20,60,140,0.25)] transition-transform duration-300 motion-safe:group-hover:scale-110">
        <Art />
      </div>
    </div>
  );
}

function Step({ step, index }) {
  const { Art } = step;
  const last = index === steps.length - 1;

  return (
    <li className="group relative flex flex-col items-center pt-14 transition-transform duration-300 motion-safe:hover:-translate-y-1">
      <Arc />

      <NumberBadge n={index + 1} />

      <div className="relative w-full max-w-[320px] drop-shadow-[0_16px_18px_rgba(20,60,140,0.22)] lg:max-w-none">
        {/* gold underlay (the "lip" under the card) */}
        <div
          className="absolute inset-0 translate-y-[9px]"
          style={{ clipPath: HEX, backgroundColor: GOLD }}
        />

        {/* gradient border: cool blue on top fading to warm gold at the base */}
        <div
          className="relative p-[1.5px]"
          style={{
            clipPath: HEX,
            backgroundImage:
              "linear-gradient(170deg,#8fb2e8 0%,#dbe6f7 45%,#e6c75a 100%)",
          }}
        >
          <div
            className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f7fd_100%)] px-6 pb-14 pt-12 text-center lg:min-h-[360px]"
            style={{ clipPath: HEX }}
          >
            {/* upper-part wash: light-blue glow that fades down, follows the hex apex */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
              style={{
                backgroundImage:
                  "radial-gradient(120% 90% at 50% 0%, #cfe0f9 0%, rgba(207,224,249,0.55) 38%, rgba(255,255,255,0) 75%)",
              }}
            />
            {/* fine gold hairline hugging the top edges of the hexagon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polyline
                points="2,14.5 50,2.5 98,14.5"
                fill="none"
                stroke={GOLD}
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative">
              <IconMedallion Art={Art} />

              <h3
                className="mt-4 text-[21px] font-bold leading-[1.15] text-[#0a2a6b]"
                style={{ fontFamily: "inherit" }}
              >
                {step.title[0]}
                <br />
                {step.title[1]}
              </h3>

              <span
                className="mx-auto mt-3 block h-[3px] w-[50px] rounded-full transition-all duration-300 group-hover:w-[72px]"
                style={{ backgroundColor: GOLD }}
              />

              <p className="mx-auto mt-3 max-w-[230px] text-[14.5px] leading-[1.45] text-[#444b57]">
                {step.desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* arc end dots sit on the card shoulders */}
      <span className="absolute left-0 top-[100px] hidden h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-[#3b82e6] lg:block" />
      <span className="absolute right-0 top-[100px] hidden h-[7px] w-[7px] translate-x-1/2 rounded-full bg-[#3b82e6] lg:block" />

      {!last && <Connector />}
    </li>
  );
}

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,#f4f8fe_0%,#ffffff_45%,#f1f6fd_100%)]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 160"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[110px] w-[240px] sm:h-[150px] sm:w-[330px]"
      >
        <defs>
          <linearGradient id="tl-o" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d4af37" />
            <stop offset="1" stopColor="#f2e08f" />
          </linearGradient>
          <linearGradient id="tl-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dbe9fb" />
            <stop offset="1" stopColor="#f4f8fe" />
          </linearGradient>
        </defs>
        <path d="M0 0 H330 C280 60 150 90 0 120 Z" fill="url(#tl-b)" />
        <path d="M0 78 C120 70 200 50 250 22 C200 90 100 130 0 150 Z" fill="url(#tl-o)" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        className="pointer-events-none absolute bottom-0 -left-20 -z-10 h-[70px] w-[260px] sm:h-[100px] sm:w-[400px]"
      >
        <defs>
          <linearGradient id="bl-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0b4bd1" />
            <stop offset="1" stopColor="#5aa0f2" />
          </linearGradient>
        </defs>
        <path d="M0 120 V30 C80 40 150 70 230 120 Z" fill="url(#bl-b)" />
        <path d="M0 24 C90 20 160 50 240 100" fill="none" stroke="#d4af37" strokeWidth="5" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        className="pointer-events-none absolute bottom-0 -right-20 -z-10 h-[70px] w-[260px] sm:h-[100px] sm:w-[400px]"
      >
        <defs>
          <linearGradient id="br-b" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#0b4bd1" />
            <stop offset="1" stopColor="#5aa0f2" />
          </linearGradient>
          <linearGradient id="br-o" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2e08f" />
            <stop offset="1" stopColor="#d4af37" />
          </linearGradient>
        </defs>
        <path d="M400 120 V40 C330 40 260 70 190 120 Z" fill="url(#br-b)" />
        <path d="M400 18 C330 24 270 50 210 96 C280 70 340 66 400 70 Z" fill="url(#br-o)" />
      </svg>

      <div className="relative w-full px-4 pb-24 pt-10 sm:px-6 sm:pt-10 lg:px-5 lg:pb-28 2xl:px-8">
        {/* ---------- heading ---------- */}
        <div className="mx-auto max-w-full text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37] bg-white px-5 py-2 text-[15px] font-semibold text-[#0a2a6b] shadow-sm">
            <Layers className="h-5 w-5 text-[#d4af37]" strokeWidth={2.2} />
            How We Work
          </span>

          <h2 style={{ fontFamily: "inherit" }} className="mt-5 text-[30px] font-bold leading-[1.15] tracking-tight text-[#0a2a6b] sm:text-[44px] lg:text-[58px]">
            A Simple Process,
            <span className="relative mt-1 block">
              <em className="font-bold italic">
                <span className="text-[#d4af37]">From </span>
                <span className="text-[#0a2a6b]">Enquiry to Delivery</span>
              </em>
            </span>
          </h2>

          <div className="mx-auto mt-5 flex max-w-[800px] items-center justify-center gap-4">
            <span className="hidden h-px w-[90px] bg-[#8a94a6] sm:block" />
            <p className="text-[14.5px] leading-[1.5] text-[#444b57] sm:text-[17px]">
              Five clear steps so you always know what happens next.
            </p>
            <span className="hidden h-px w-[90px] bg-[#8a94a6] sm:block" />
          </div>
        </div>

        {/* ---------- steps ---------- */}
        <div className="relative mx-auto mt-10 max-w-[520px] sm:mt-12 lg:max-w-none">
          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-x-[26px]">
            {steps.map((s, i) => (
              <Step key={s.title.join(" ")} step={s} index={i} />
            ))}
          </ol>
        </div>

        {/* ---------- CTA ---------- */}
        <div className="mt-10 flex justify-center sm:mt-6">
          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-between gap-10 rounded-full bg-[linear-gradient(90deg,#0a2a6b,#123f9c)] py-2 pl-12 pr-2 text-[20px] font-semibold text-white transition hover:brightness-110 sm:w-auto"
          >
            Start Your Enquiry
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(160deg,#f2e08f,#c9a227)] text-white transition group-hover:translate-x-0.5">
              <ArrowRight className="h-6 w-6" strokeWidth={2.6} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}