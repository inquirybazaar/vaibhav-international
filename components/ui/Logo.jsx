import Link from "next/link";
import { useEffect, useState } from "react";

export function FlaskMark({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd0f7" />
          <stop offset="1" stopColor="#1a68a0" />
        </linearGradient>
      </defs>
      <path
        d="M19 5h10M21 5v14L9 38a4 4 0 003.5 6h23a4 4 0 003.5-6L27 19V5"
        stroke="#154f7b"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 33h20l4.5 8a2 2 0 01-1.8 3H11.3a2 2 0 01-1.8-3L14 33z" fill="url(#logoGrad)" />
      <path d="M24 40c-4-1-5-5 0-8 5 3 4 7 0 8z" fill="#fff" fillOpacity="0.8" />
    </svg>
  );
}


export default function Logo({ variant = "dark", className = "h-[52px] w-auto" }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = variant === "light" || scrolled ? "text-white" : "text-brand-800";

  return (
    <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
      <img
        src="/vi_tran_logo.png"
        alt="Vaibhav International logo"
        className={`shrink-0 object-contain ${className}`}
      />
   {/* <span className="brand-name">
  Guruji <span className="brand-name-accent">Colours Enterprises</span>
</span> */}
    </Link> 
  );
}