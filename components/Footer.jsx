"use client";

import Link from "next/link";
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { company } from "@/lib/company";
import { categories } from "@/lib/products";

const quick = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Blogs", href: "/blogs" },
];
const WhatsApp = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const productLinks = categories.map((c) => ({
  label: c.label,
  href: `/products?category=${c.id}`,
}));

const socials = [
  { icon: Facebook, label: "Facebook", href: company.socials.facebook },
  { icon: Twitter, label: "YouTube", href: company.socials.youtube },
  { icon: Linkedin, label: "LinkedIn", href: company.socials.linkedin },
];

const contacts = [
  { icon: Phone, text: company.phone, href: `tel:${company.phoneHref}` },
  { icon: WhatsApp, text: company.phoneAlt, href: `https://wa.me/+918287326940` },
  { icon: Mail, text: company.email, href: `mailto:${company.email}` },
  {
    icon: MapPin,
    text: company.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`,
    external: true,
  },
];

/* link with a navy dash that grows in on hover */
function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center text-[14px] text-slate-600 transition-colors duration-300 hover:text-[#0a2e6e]"
    >
      <span className="h-px w-0 shrink-0 bg-[#b8891f] transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
      {children}
    </Link>
  );
}

function Col({ title, children }) {
  return (
    <div>
      <h4 className="font-serif text-[18px] font-semibold text-slate-900">{title}</h4>
      <div className="mb-4 mt-1.5 h-[2px] w-10 rounded-full bg-[#d4a537]" />
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-[#f3f4f6] to-[#e5e7eb] text-slate-700">
      {/* gold top edge */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#d4a537] to-transparent" />

      {/* decorative rings */}
      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full border-[56px] border-slate-900/[0.03]" />
      <div className="pointer-events-none absolute -bottom-52 -right-32 -z-10 h-[480px] w-[480px] rounded-full border-[64px] border-slate-900/[0.04]" />

      <div className="mx-auto max-w-[1440px] px-[6%] pt-12">
        <nav aria-label="Footer">
          <div className="grid gap-8 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.4fr]">
            {/* Brand */}
            <div>
              <div className="inline-block h-40">
                <img src="/gt.webp" alt="Vaibhav International" width={200} height={120} />
              </div>
              <p className="mt-4 max-w-[280px] text-[14px] leading-relaxed text-slate-600 font-bold leading-none text-brand-900">
                Since 2004, Vaibhav International has been an ISO-certified manufacturer delivering reliable, high-quality chemical solutions with a focus on innovation and customer value.
              </p>

              <div className="mt-6 flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2e6e] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a537] hover:bg-[#d4a537] hover:text-[#0a2e6e] hover:shadow-[0_10px_24px_rgba(212,165,55,0.35)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <Col title="Quick Links">
              <ul className="space-y-2.5">
                {quick.map(({ label, href }) => (
                  <li key={label} className="font-medium text-[18px] text-slate-600 transition-colors duration-300 hover:text-[#0a2e6e]">
                    <FooterLink href={href}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </Col>

            <Col title="Our Products">
              <ul className="space-y-2.5">
                {productLinks.slice(0, 5).map(({ label, href }) => (
                 <li key={label} className="font-medium text-[18px] text-slate-600 transition-colors duration-300 hover:text-[#0a2e6e]">
                    <FooterLink href={href}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </Col>

            <Col title="Contact Us">
              <ul className="space-y-3">
                {contacts.map(({ icon: Icon, text, href, external }) => (
                 <li key={text} className="font-medium text-[18px] text-slate-600 transition-colors duration-300 hover:text-[#0a2e6e]">
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-start gap-3 text-[14px] text-slate-600 transition-colors duration-300 hover:text-[#0a2e6e]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-[#b8891f] transition-all duration-300 group-hover:border-[#d4a537] group-hover:bg-[#d4a537] group-hover:text-[#0a2e6e]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="break-words pt-1 leading-snug">{text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Col>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-300 bg-[#dcdfe4]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-1 px-[6%] py-4 text-center text-[13px] text-slate-600 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {company.name} All Rights Reserved. · GST: {company.gst}
          </p>
          <div className="flex items-center gap-2">
            Website Designed By Inquiry Bazaar Pvt. Ltd.
            <a href="https://inquirybazaar.com/" className="font-medium text-[#0a2e6e] transition-colors hover:text-[#b8891f]">
              B2B Marketplace
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}