import { company } from "@/lib/company";

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "shrink-0 text-[#ffb056]",
  "aria-hidden": true,
};

const Phone = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  </svg>
);

const Mail = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const linkCls =
  "inline-flex min-w-0 items-center gap-2 transition-colors duration-[180ms] ease-out hover:text-[#ffb056]";
const textCls = "overflow-hidden text-ellipsis whitespace-nowrap";

export default function TopBar() {
  return (
    <div className="relative z-[31] bg-black/90 text-[0.82rem] font-semibold text-white max-[720px]:text-[0.74rem]">
      <div className="flex min-h-9 items-center justify-between gap-4 px-11 py-1.5 max-[720px]:gap-3 max-[720px]:px-3">
        {/* Left: GST */}
        <span className="shrink-0 whitespace-nowrap">GST: {company.gst}</span>

        {/* Right: contact details */}
        <div className="flex min-w-0 items-center gap-[26px] max-[720px]:gap-3">
          {/* email: desktop only */}
          <a href={`mailto:${company.email}`} className={`${linkCls} max-[720px]:hidden`}>
            <Mail />
            <span className={textCls}>{company.email}</span>
          </a>
          <a href={`tel:${company.phoneHref}`} className={linkCls}>
            <Phone />
            <span className={textCls}>{company.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}