import Link from "next/link";
import {
  Boxes,
  ChevronRight,
  Clock,
  Handshake,
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Suspense } from "react";
import { company, whatsappLink } from "@/lib/company";
import ContactForm from "@/components/ContactForm";
import LocationMap from "@/components/LocationMap";

export const metadata = {
  title: "Contact Us",
  description:
    "Get a quote from Vaibhav International for titanium dioxide, road marking materials, resins, stearates and more. Call, WhatsApp or email our New Delhi team.",
};

const heroFeatures = [
  { icon: Boxes, label: "Bulk Supply Available" },
  { icon: Handshake, label: "Reliable Sourcing" },
  { icon: Headset, label: "Technical Assistance" },
];

const channels = [
  {
    icon: Phone,
    label: "Call us",
    value: company.phone,
    href: `tel:${company.phoneHref}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    href: whatsappLink(
      "Hello, I would like a quote for your chemical products.",
    ),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: company.address,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#f8faff] text-[#101d3d]">
      {/* Hero / breadcrumb banner */}
      <section className="relative isolate overflow-hidden bg-[#eaf2fb]">
        {/* Background image */}
        <img
          src="/contact_bg.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
        />

        {/* White fade on the left so the text stays readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/90 to-white/10 lg:via-white/75 lg:to-transparent"
        />

        {/* Blue wave, bottom-left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 140"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[70px] w-[70%] sm:h-[100px] lg:h-[130px] lg:w-[42%]"
        >
          <defs>
            <linearGradient id="wave-a" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1e6fe0" />
              <stop offset="1" stopColor="#5aa9f2" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="wave-b" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#0b4fb3" />
              <stop offset="1" stopColor="#1e6fe0" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path
            d="M0 40 C 150 30, 300 70, 470 110 C 540 126, 600 134, 640 140 L0 140 Z"
            fill="url(#wave-a)"
            opacity="0.55"
          />
          <path
            d="M0 80 C 140 76, 280 100, 420 128 C 490 138, 560 140, 640 140 L0 140 Z"
            fill="url(#wave-b)"
          />
        </svg>

        <div className="mx-auto flex min-h-[380px] sm:min-h-[440px] max-w-[1440px] items-center px-5 pb-20 pt-[110px] sm:px-8 sm:pb-20 lg:min-h-[580px] lg:px-10 lg:pb-24 lg:pt-[150px]">
          <div className="max-w-[560px]">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 text-[15px] font-medium sm:text-[16px]">
                <li>
                  <Link
                    href="/"
                    className="text-[#5b6b84] transition-colors hover:text-gold-deep"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-[#5b6b84]" />
                </li>
                <li aria-current="page" className="font-semibold text-[#0b2a5b]">
                  Contact Us
                </li>
              </ol>
            </nav>

            <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight text-[#0b2a5b] sm:text-[52px] lg:text-[64px]">
              Contact <span className="text-[#0866f5]">Us</span>
            </h1>

            <span className="mt-3 block h-[5px] w-[110px] rounded-full bg-[#f28c28]" />

            <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#1f3556] sm:text-[19px]">
              Get in touch for{" "}
              <strong className="font-bold text-[#0b2a5b]">
                Titanium Dioxide (TiO<sub>2</sub>)
              </strong>{" "}
              supply, bulk pricing and technical support.
            </p>

            <ul className="mt-6 flex flex-wrap items-stretch gap-y-4">
              {heroFeatures.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex w-1/3 flex-col items-center gap-2 px-2 text-center sm:w-auto sm:px-6 sm:first:pl-0 ${
                    i > 0 ? "sm:border-l sm:border-[#c3d0e0]" : ""
                  }`}
                >
                  <Icon
                    className="h-8 w-8 text-[#154f7b] sm:h-10 sm:w-10"
                    strokeWidth={1.6}
                  />
                  <span className="max-w-[120px] text-[13px] font-semibold leading-tight text-[#0b2a5b] sm:text-[15px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] xl:gap-8">
          <div className="space-y-4">
            {channels.map(({ icon: Icon, label, value, href, external }) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#154f7b]">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8794aa]">
                      {label}
                    </span>
                    <span className="mt-0.5 block break-words text-[14px] font-bold text-[#14264b]">
                      {value}
                    </span>
                  </span>
                </>
              );
              const cardClass =
                "flex items-center gap-4 rounded-[15px] border border-[#dce6f2] bg-white p-4 shadow-[0_5px_20px_rgba(20,55,100,0.035)]";
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`${cardClass} transition-all hover:-translate-y-0.5 hover:border-[#b8d2f7]`}
                >
                  {body}
                </a>
              ) : (
                <div key={label} className={cardClass}>
                  {body}
                </div>
              );
            })}

            <div className="flex items-start gap-3 rounded-[15px] border border-[#dce9fb] bg-[linear-gradient(145deg,#f1f7ff,#e5efff)] p-5">
              <Clock size={20} className="mt-0.5 shrink-0 text-[#154f7b]" />
              <p className="text-[12px] leading-[1.7] text-[#52627e]">
                Need a quick answer? WhatsApp is the fastest way to reach us.
                Include the grade, quantity and delivery location in your enquiry.
              </p>
            </div>
          </div>

          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>

          <div className="lg:col-span-2">
            <LocationMap />
          </div>
        </div>
      </section>
    </div>
  );
}