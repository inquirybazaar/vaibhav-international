"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Globe, ShoppingCart } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import { company } from "@/lib/company";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});


const PRODUCT_IMAGE = "/rutile-grade-titanium-dioxide_gc.png";

const PRODUCT_BOX = [640, 520, 620, 325];

const H = 840;

const FAN_SCALE = 0.88;

const W = 1672;
const MID = 984; // symmetry axis of the card fan
const FAN_ORIGIN_Y = 96;
const DY = 941 - H; // how much the bottom decoration moves up

const cq = (n) => `${((n / W) * 100).toFixed(4)}cqw`;
const px = (x) => `${((x / W) * 100).toFixed(4)}%`;
const py = (y) => `${((y / H) * 100).toFixed(4)}%`;

const box = (x, y, w, h) => ({
  position: "absolute",
  left: px(x),
  top: py(y),
  width: px(w),
  height: py(h),
});

const at = (x, y) => ({
  position: "absolute",
  left: px(x),
  top: py(y),
  transform: "translate(-50%, -50%)",
});

const NAVY = "#0b2f73";
const BLUE = "#1b4fb0";
const BODY = "#4f5f7c";
const GOLD_BG = "linear-gradient(90deg,#b8801a 0%,#f0bf4a 50%,#c8921f 100%)";
const GOLD_TEXT = "linear-gradient(90deg,#b8791a 0%,#d9a02a 55%,#e6ae3a 100%)";

/* ---------- helpers ---------- */
function roundedPoly(pts, rs) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const prev = pts[(i + n - 1) % n];
    const next = pts[(i + 1) % n];
    const r = rs[i];
    const v1 = [prev[0] - p[0], prev[1] - p[1]];
    const v2 = [next[0] - p[0], next[1] - p[1]];
    const l1 = Math.hypot(v1[0], v1[1]);
    const l2 = Math.hypot(v2[0], v2[1]);
    const a = [p[0] + (v1[0] / l1) * r, p[1] + (v1[1] / l1) * r];
    const b = [p[0] + (v2[0] / l2) * r, p[1] + (v2[1] / l2) * r];
    d += `${i === 0 ? "M" : "L"}${a[0].toFixed(1)},${a[1].toFixed(1)} Q${p[0]},${p[1]} ${b[0].toFixed(1)},${b[1].toFixed(1)} `;
  }
  return d + "Z";
}

const mirror = (pts) => pts.map(([x, y]) => [2 * MID - x, y]);

/* card silhouettes (left side drawn, right side mirrored) */
const C1 = [[415, 325], [725, 470], [552, 745], [352, 655]];
const R1 = [130, 120, 60, 40];
const C2 = [[670, 105], [895, 410], [705, 508], [498, 288]];
const R2 = [100, 80, 70, 90];
const C3 = [[810, 102], [1155, 102], [1095, 395], [875, 395]];
const R3 = [85, 85, 32, 32];

const PATH_1 = roundedPoly(C1, R1);
const PATH_5 = roundedPoly(mirror(C1), R1);
const PATH_2 = roundedPoly(C2, R2);
const PATH_4 = roundedPoly(mirror(C2), R2);
const PATH_3 = roundedPoly(C3, R3);

/* arc through the five nodes */
const ARC_CX = 978;
const ARC_R = 373;
const ARC_DX = Math.sqrt(ARC_R ** 2 - 80 ** 2);
const ARC_PATH = `M${ARC_CX - ARC_DX},720 A${ARC_R},${ARC_R} 0 0 1 ${ARC_CX + ARC_DX},720`;
const NODES = [[653, 617], [800, 471], [981, 427], [1159, 471], [1303, 617]];

/* ---------- custom icons ---------- */
function FactoryIcon() {
  return (
    <svg
      viewBox="0 0 72 58"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 55V32l16 8V32l16 8V32l16 8V55Z" />
      <path d="M54 55V14h7v41" />
      <path d="M64 55V4h5v51" />
      <path d="M3 55h66" />
      <path d="M10 48h4M26 48h4M42 48h4" />
    </svg>
  );
}

function scallop(cx, cy, r1, r2, n) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 === 0 ? r1 : r2;
    d += `${i === 0 ? "M" : "L"}${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)} `;
  }
  return d + "Z";
}

function AwardIcon() {
  return (
    <svg
      viewBox="0 0 64 70"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={scallop(32, 26, 23, 20.5, 14)} />
      <circle cx="32" cy="26" r="14.5" />
      <path d="M25 26.5l5 5 9-10.5" />
      <path d="M20 45L13 66l11-5 5 7 3-20" />
      <path d="M44 45l7 21-11-5" />
    </svg>
  );
}

function FeatureIcon({ k }) {
  switch (k) {
    case "manufacturer":
      return <FactoryIcon />;
    case "range":
      return <FlaskConical size="100%" strokeWidth={1.7} />;
    case "retail":
      return <ShoppingCart size="100%" strokeWidth={1.9} />;
    case "export":
      return <Globe size="100%" strokeWidth={1.8} />;
    case "registered":
      return <AwardIcon />;
    default:
      return null;
  }
}

/* ---------- small layout pieces ---------- */
function Lines({ l }) {
  return (
    <>
      {l.map((t, i) => (
        <span key={i}>
          {t}
          {i < l.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

function Txt({ x, y, fs, lh, align = "center", style, children }) {
  return (
    <div
      style={{
        ...at(x, y),
        fontSize: cq(fs),
        lineHeight: cq(lh),
        textAlign: align,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Dash({ x, y, w = 52 }) {
  return (
    <div
      style={{
        ...at(x, y),
        width: px(w),
        height: cq(4),
        borderRadius: 999,
        background: GOLD_BG,
      }}
    />
  );
}

/* ---------- molecule (top right) ---------- */
function MoleculeSvg() {
  const spheres = [
    [1407, 97, 24],
    [1495, 130, 26],
    [1546, 58, 40],
    [1636, 20, 30],
    [1650, 128, 40],
    [1550, 225, 38],
  ];
  const sticks = [
    [[1407, 97], [1495, 130]],
    [[1495, 130], [1546, 58]],
    [[1546, 58], [1636, 20]],
    [[1546, 58], [1650, 128]],
    [[1650, 128], [1550, 225]],
  ];
  return (
    <svg viewBox="1370 0 302 270" width="100%" height="100%" aria-hidden>
      <defs>
        <radialGradient id="why-mol" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#c3d8f5" />
          <stop offset="1" stopColor="#7fa6de" />
        </radialGradient>
      </defs>
      {sticks.map(([a, b], i) => (
        <g key={i}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#aebfd7" strokeWidth={9} strokeLinecap="round" />
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#dbe6f4" strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      {spheres.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="url(#why-mol)" stroke="#9db9e0" strokeWidth={1.2} />
          <ellipse cx={x - r * 0.3} cy={y - r * 0.38} rx={r * 0.42} ry={r * 0.26} fill="#fff" opacity={0.7} />
        </g>
      ))}
    </svg>
  );
}

/* ---------- dome + podium (the product image sits on top of this) ---------- */
function SceneBase({ p }) {
  const id = (n) => `${p}-${n}`;
  return (
    <>
      <defs>
        <linearGradient id={id("dome")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c46ac" />
          <stop offset="0.42" stopColor="#2f6fcc" />
          <stop offset="0.78" stopColor="#8fb5ea" />
          <stop offset="1" stopColor="#dde9fa" />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("top")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#e7eef8" />
          <stop offset="1" stopColor="#fbfcfe" />
        </linearGradient>
        <linearGradient id={id("side")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f9fd" />
          <stop offset="1" stopColor="#d9e2ef" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9a93f" />
          <stop offset="0.5" stopColor="#f6d06b" />
          <stop offset="1" stopColor="#c8921f" />
        </linearGradient>
        <filter id={id("blur")} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* blue dome */}
      <path d="M648,860 L648,800 A332,332 0 0 1 1312,800 L1312,860 Z" fill={`url(#${id("dome")})`} />
      <ellipse cx="930" cy="835" rx="330" ry="150" fill={`url(#${id("glow")})`} />

      {/* marble podium */}
      <path d="M556,853 V880 A392,42 0 0 0 1340,880 V853 Z" fill={`url(#${id("side")})`} />
      <ellipse cx="948" cy="853" rx="392" ry="50" fill={`url(#${id("top")})`} />
      <g fill="none" stroke="#c4cfdf" strokeWidth={1.4} opacity={0.55}>
        <path d="M650,850 C730,832 790,872 880,860" />
        <path d="M1010,872 C1090,850 1150,880 1240,858" />
        <path d="M760,880 C820,868 860,888 930,880" />
        <path d="M1100,836 C1150,830 1190,846 1250,838" />
      </g>
      <path d="M556,886 A392,42 0 0 0 1340,886" fill="none" stroke="#f3d37a" strokeWidth={9} opacity={0.35} filter={`url(#${id("blur")})`} />
      <path d="M556,884 A392,42 0 0 0 1340,884" fill="none" stroke={`url(#${id("gold")})`} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M556,853 A392,50 0 0 1 1340,853" fill="none" stroke="#fff" strokeWidth={2} opacity={0.8} />
    </>
  );
}

/* ---------- content ---------- */
function splitUdyam(u) {
  const i = u.indexOf("-") + 1;
  return [u.slice(0, i), u.slice(i)];
}

export default function WhyChoose() {
  const [uHead, uTail] = splitUdyam(String(company.udyam));

  const features = [
    {
      key: "manufacturer",
      title: ["Manufacturer"],
      desc: ["Titanium dioxide,", "pigments and industrial", "chemicals from", "New Delhi."],
      d: { icon: [508, 444], iconSize: 71, title: [520, 500], dash: [513, 528], desc: [513, 590.5], lh: 23.7 },
    },
    {
      key: "range",
      title: ["Wide Product", "Range"],
      desc: ["Rutile and anatase TiO\u2082,", "carbon black, minerals", "and polymer", "additives."],
      d: { icon: [690, 216], iconSize: 66, title: [697, 285], dash: [697, 328], desc: [705, 388.5], lh: 23 },
    },
    {
      key: "retail",
      title: ["Wholesale", "and Retail"],
      desc: ["We supply both", "wholesale and retail", "requirements."],
      active: true,
      d: { icon: [980, 155], iconSize: 66, title: [984, 223], dash: [984, 266], desc: [984, 317.5], lh: 23.5 },
    },
    {
      key: "export",
      title: ["Export", "Markets"],
      desc: ["Supplying the UK,", "South Africa, the USA", "and more."],
      d: { icon: [1280, 218], iconSize: 62, title: [1276, 285], dash: [1277, 328], desc: [1265, 379.5], lh: 23.5 },
    },
    {
      key: "registered",
      title: ["Registered", "Business"],
      desc: [`GSTIN ${company.gst}.`, `Udyam ${uHead}`.trim(), `${uTail}.`],
      d: { icon: [1457, 447], iconSize: 62, title: [1459, 519], dash: [1459, 562], desc: [1463, 610.5], lh: 23.5 },
    },
  ];

  return (
    <section id="why" className="relative isolate overflow-hidden bg-white">
      {/* =============================== DESKTOP =============================== */}
      <div className="mx-auto hidden max-w-[1920px] lg:block">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: `${W} / ${H}`,
            containerType: "inline-size",
            overflow: "hidden",
            background:
              "radial-gradient(ellipse at 85% 30%, #eef4fc 0%, rgba(255,255,255,0) 55%), linear-gradient(180deg,#f8fbff 0%,#ffffff 45%,#f3f7fd 100%)",
          }}
        >
          {/* ---------- background decoration ---------- */}
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="bg-blue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0a3a96" />
                <stop offset="1" stopColor="#2a6ccb" />
              </linearGradient>
              <linearGradient id="bg-blue2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#0a3a96" />
                <stop offset="1" stopColor="#3b7ad8" />
              </linearGradient>
              <linearGradient id="bg-gold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#c8921f" />
                <stop offset="0.5" stopColor="#f5cf68" />
                <stop offset="1" stopColor="#c8921f" />
              </linearGradient>
              <linearGradient id="bg-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#a9bcd8" stopOpacity="0.6" />
                <stop offset="1" stopColor="#a9bcd8" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* top-left corner swoosh */}
            <path d="M0,0 H212 C150,40 70,68 0,78 Z" fill="url(#bg-blue)" />
            <path d="M0,62 C75,56 155,30 218,0 H236 C175,40 85,78 0,92 Z" fill="#6f9be0" opacity={0.55} />
            <path d="M0,102 C85,92 165,52 222,0" fill="none" stroke="url(#bg-gold)" strokeWidth={5} strokeLinecap="round" />

            {/* factory silhouette (scaled down, sits on the bottom-left wave) */}
            <g transform={`translate(30 ${857 - DY}) scale(0.62) translate(-30 -857)`}>
              <g fill="url(#bg-fade)">
                <rect x="38" y="782" width="10" height="75" rx="3" />
                <rect x="64" y="728" width="14" height="130" rx="6" />
                <rect x="92" y="768" width="46" height="90" rx="8" />
                <rect x="150" y="800" width="26" height="58" rx="4" />
                <rect x="184" y="716" width="30" height="142" rx="14" />
                <rect x="222" y="780" width="54" height="78" rx="10" />
                <rect x="288" y="798" width="30" height="60" rx="4" />
                <rect x="330" y="762" width="24" height="96" rx="8" />
                <rect x="30" y="835" width="330" height="22" rx="4" />
              </g>
              <g stroke="#ffffff" strokeWidth={2} opacity={0.5}>
                <path d="M92,790h46M92,810h46M92,830h46M222,800h54M222,822h54M184,760h30M184,790h30M184,820h30" />
              </g>
            </g>

            {/* bottom waves (anchored to the bottom edge) */}
            <g transform={`translate(0 ${-DY})`}>
              <path d="M0,872 C200,872 400,902 650,941" fill="none" stroke="#bcd2f1" strokeWidth={3} opacity={0.7} />
              <path d="M0,858 C140,862 300,890 470,941 H0 Z" fill="#dce8f8" />
              <path d="M0,884 C150,890 300,912 440,941 H0 Z" fill="url(#bg-blue2)" />
              <path d="M0,903 C120,910 250,925 340,941" fill="none" stroke="#6f9be0" strokeWidth={2} opacity={0.7} />

              <path d="M1330,941 C1440,905 1570,850 1672,790 V814 C1585,868 1465,915 1405,941 Z" fill="url(#bg-gold)" />
              <path d="M1372,941 C1480,925 1595,893 1672,848 V941 Z" fill="url(#bg-blue)" />
            </g>
          </svg>

          {/* molecule, top right */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={box(1370, 0, 302, 270)}
            className="pointer-events-none"
          >
            <MoleculeSvg />
          </motion.div>

          {/* ---------- header pill ---------- */}
          <div style={{ ...box(500, 54, 78, 2), background: "linear-gradient(90deg,transparent,#d9a93f)" }} />
          <div style={{ ...box(1093, 54, 82, 2), background: "linear-gradient(90deg,#d9a93f,transparent)" }} />
          <div
            style={{
              ...box(578, 28, 515, 55),
              border: `${cq(2.5)} solid #d9a93f`,
              borderRadius: 999,
              background: "linear-gradient(180deg,#ffffff,#fbfcff)",
              boxShadow: "0 6px 22px rgba(30,80,180,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: cq(14),
              boxSizing: "border-box",
            }}
          >
            <span style={{ width: cq(30), height: cq(30), color: "#d9a21f", display: "inline-flex" }}>
              <FlaskConical size="100%" strokeWidth={1.9} />
            </span>
            <span
              style={{
                fontSize: cq(20.5),
                fontWeight: 800,
                color: "#0b3a8f",
                letterSpacing: "-0.005em",
                whiteSpace: "nowrap",
              }}
            >
              WHY CHOOSE VAIBHAV INTERNATIONAL?
            </span>
          </div>

          {/* ---------- left column ---------- */}
          <h2
            className={playfair.className}
            style={{
              position: "absolute",
              left: px(58),
              top: py(143.5),
              margin: 0,
              fontSize: cq(68),
              lineHeight: cq(69),
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: NAVY,
              whiteSpace: "nowrap",
            }}
          >
            Your Trusted
            <br />
            Partner in
            <br />
            {["Chemical", "Excellence"].map((word, i) => (
              <span key={word}>
                <span
                  style={{
                    fontStyle: "italic",
                    background: GOLD_TEXT,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    paddingRight: "0.08em",
                  }}
                >
                  {word}
                </span>
                {i === 0 && <br />}
              </span>
            ))}
          </h2>

          <div
            style={{
              ...box(60, 449, 168, 5),
              borderRadius: 999,
              background: "linear-gradient(90deg,#c8921f 0%,#e6b13d 55%,rgba(230,177,61,0) 100%)",
            }}
          />

          <p
            style={{
              position: "absolute",
              left: px(60),
              top: py(521.5),
              transform: "translateY(-50%)",
              margin: 0,
              fontSize: cq(18),
              lineHeight: cq(28.5),
              color: BODY,
              whiteSpace: "nowrap",
            }}
          >
            Titanium dioxide, pigments, carbon
            <br />
            black and industrial chemicals from a
            <br />
            New Delhi manufacturer.
          </p>

          <Link
            href="/products"
            style={{
              ...box(52, 602, 297, 59),
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              background: "linear-gradient(90deg,#0d3f9c,#0a2c70)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "0 10px 24px rgba(10,50,130,0.35)",
              boxSizing: "border-box",
              paddingLeft: cq(25),
              color: "#fff",
              fontSize: cq(20),
              fontWeight: 600,
              whiteSpace: "nowrap",
              textDecoration: "none",
            }}
          >
            Explore Our Products
            <span
              style={{
                marginLeft: "auto",
                marginRight: cq(10),
                width: cq(52),
                height: cq(52),
                borderRadius: "50%",
                background: "linear-gradient(180deg,#f5bd3f,#d9951c)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                boxShadow: "0 3px 8px rgba(120,80,0,0.35)",
              }}
            >
              <span style={{ width: cq(26), height: cq(26), display: "inline-flex" }}>
                <ArrowRight size="100%" strokeWidth={2.6} />
              </span>
            </span>
          </Link>

          {/* ---------- FAN LAYER: cards + arc + dome + product image (scaled to stay lean) ---------- */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${FAN_SCALE})`,
              transformOrigin: `${((MID / W) * 100).toFixed(3)}% ${((FAN_ORIGIN_Y / H) * 100).toFixed(3)}%`,
            }}
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="absolute inset-0 h-full w-full"
              style={{ overflow: "visible" }}
              aria-hidden
            >
              <defs>
                <linearGradient id="d-goldV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f6d775" />
                  <stop offset="1" stopColor="#c08a1c" />
                </linearGradient>
                <linearGradient id="d-goldS" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f6d06b" />
                  <stop offset="0.5" stopColor="#b8821a" />
                  <stop offset="1" stopColor="#f6d06b" />
                </linearGradient>
                <linearGradient id="d-card" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#f3f7fd" />
                </linearGradient>
                <linearGradient id="d-navy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0f439f" />
                  <stop offset="1" stopColor="#07245f" />
                </linearGradient>
                <radialGradient id="d-node" cx="0.4" cy="0.35" r="0.7">
                  <stop offset="0" stopColor="#ffe9a8" />
                  <stop offset="1" stopColor="#c8921f" />
                </radialGradient>
                <filter id="d-sh" x="-20%" y="-20%" width="140%" height="150%">
                  <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#2a5cb8" floodOpacity="0.2" />
                </filter>
                <filter id="d-shGold" x="-20%" y="-20%" width="140%" height="160%">
                  <feDropShadow dx="0" dy="8" stdDeviation="11" floodColor="#c8921f" floodOpacity="0.5" />
                </filter>
                <filter id="d-shNode" x="-60%" y="-60%" width="220%" height="220%">
                  <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#8a5f10" floodOpacity="0.35" />
                </filter>
                <clipPath id="d-clip1">
                  <path d={PATH_1} />
                </clipPath>
                <clipPath id="d-clip5">
                  <path d={PATH_5} />
                </clipPath>
                <clipPath id="d-clip3">
                  <path d={PATH_3} />
                </clipPath>
              </defs>

              {/* cards */}
              <path d={PATH_1} fill="url(#d-card)" stroke="#e8eef8" strokeWidth={1.5} filter="url(#d-sh)" />
              <path d={PATH_5} fill="url(#d-card)" stroke="#e8eef8" strokeWidth={1.5} filter="url(#d-sh)" />
              <path d={PATH_2} fill="url(#d-card)" stroke="#e8eef8" strokeWidth={1.5} filter="url(#d-sh)" />
              <path d={PATH_4} fill="url(#d-card)" stroke="#e8eef8" strokeWidth={1.5} filter="url(#d-sh)" />

              {/* gold crescents on Manufacturer / Registered Business */}
              <g clipPath="url(#d-clip1)">
                <path d="M340,640 Q470,642 570,748 L570,770 L340,770 Z" fill="url(#d-goldV)" />
              </g>
              <g clipPath="url(#d-clip5)">
                <path
                  d={`M${2 * MID - 340},640 Q${2 * MID - 470},642 ${2 * MID - 570},748 L${2 * MID - 570},770 L${2 * MID - 340},770 Z`}
                  fill="url(#d-goldV)"
                />
              </g>

              {/* active navy card */}
              <path d={PATH_3} fill="url(#d-navy)" stroke="url(#d-goldS)" strokeWidth={5} filter="url(#d-shGold)" />
              <path d={PATH_3} fill="none" stroke="#ffffff" strokeWidth={1.2} opacity={0.25} />
              <g clipPath="url(#d-clip3)">
                <path d="M868,372 Q985,408 1102,372 V400 H868 Z" fill="url(#d-goldV)" />
                <path d="M868,360 Q985,394 1102,360" fill="none" stroke="#ffe9a8" strokeWidth={2} opacity={0.6} />
              </g>

              {/* arc + nodes */}
              <path d={ARC_PATH} fill="none" stroke="#f1d58a" strokeWidth={7} opacity={0.3} />
              <path d={ARC_PATH} fill="none" stroke="#d9a93f" strokeWidth={2.5} />
              {NODES.map(([x, y], i) => (
                <g key={i} filter="url(#d-shNode)">
                  <circle cx={x} cy={y} r={19} fill="#ffffff" stroke="#d9a93f" strokeWidth={3} />
                  <circle cx={x} cy={y} r={7.5} fill="url(#d-node)" />
                </g>
              ))}

              {/* dome + podium */}
              <SceneBase p="d" />
            </svg>

            {/* YOUR PRODUCT IMAGE */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PRODUCT_IMAGE}
              alt="Venator Tioxide TR92 titanium dioxide"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              style={{
                ...box(PRODUCT_BOX[0], PRODUCT_BOX[1], PRODUCT_BOX[2], PRODUCT_BOX[3]),
                objectFit: "contain",
                objectPosition: "center bottom",
              }}
            />

            {/* card content */}
            {features.map((f) => {
              const retail = f.active;
              return (
                <div key={f.key}>
                  <div
                    style={{
                      ...at(f.d.icon[0], f.d.icon[1]),
                      width: cq(f.d.iconSize),
                      height: cq(f.d.iconSize),
                      color: retail ? "#e0a526" : BLUE,
                      display: "flex",
                    }}
                  >
                    <FeatureIcon k={f.key} />
                  </div>
                  <Txt
                    x={f.d.title[0]}
                    y={f.d.title[1]}
                    fs={retail ? 27 : 25.5}
                    lh={30}
                    style={{ fontWeight: 800, color: retail ? "#ffffff" : NAVY, letterSpacing: "-0.01em" }}
                  >
                    <Lines l={f.title} />
                  </Txt>
                  <Dash x={f.d.dash[0]} y={f.d.dash[1]} w={retail ? 54 : 52} />
                  <Txt
                    x={f.d.desc[0]}
                    y={f.d.desc[1]}
                    fs={17}
                    lh={f.d.lh}
                    style={{ color: retail ? "#eaf0fc" : BODY }}
                  >
                    <Lines l={f.desc} />
                  </Txt>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="px-5 pb-10 pt-8 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-[640px]">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-full border-2 border-[#d9a93f] bg-white px-5 py-2.5 shadow-[0_6px_22px_rgba(30,80,180,0.12)]">
            <FlaskConical className="h-5 w-5 shrink-0 text-[#d9a21f]" strokeWidth={1.9} />
            <span className="text-[12px] font-extrabold tracking-tight text-[#0b3a8f] sm:text-[14px]">
              WHY CHOOSE VAIBHAV INTERNATIONAL?
            </span>
          </div>

          <h2
            className={`${playfair.className} mt-6 text-[42px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[54px]`}
            style={{ color: NAVY }}
          >
            Your Trusted
            <br />
            Partner in
            <br />
            <span
              className="italic"
              style={{
                background: GOLD_TEXT,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                paddingRight: "0.08em",
              }}
            >
              Chemical
              <br />
              Excellence
            </span>
          </h2>

          <div
            className="mt-5 h-[5px] w-40 rounded-full"
            style={{ background: "linear-gradient(90deg,#c8921f,#e6b13d 55%,rgba(230,177,61,0))" }}
          />

          <p className="mt-5 max-w-[360px] text-[16px] leading-[1.55] text-[#4f5f7c]">
            Titanium dioxide, pigments, carbon black and industrial chemicals from a New Delhi manufacturer.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-6 rounded-full border border-white/20 py-[6px] pl-6 pr-[6px] text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(10,50,130,0.35)]"
            style={{ background: "linear-gradient(90deg,#0d3f9c,#0a2c70)" }}
          >
            Explore Our Products
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full text-white"
              style={{ background: "linear-gradient(180deg,#f5bd3f,#d9951c)" }}
            >
              <ArrowRight size={22} strokeWidth={2.6} />
            </span>
          </Link>

          <div className="mt-8 flex flex-col gap-2.5">
            {features.map((f) => {
              const retail = f.active;
              return (
                <div
                  key={f.key}
                  className="flex items-center gap-4 rounded-[26px] border p-3.5"
                  style={
                    retail
                      ? {
                          background: "linear-gradient(180deg,#0f439f,#07245f)",
                          borderColor: "#d6a83c",
                          boxShadow: "0 12px 28px rgba(200,146,31,0.4)",
                          color: "#fff",
                        }
                      : {
                          background: "linear-gradient(180deg,#fff,#f3f7fd)",
                          borderColor: "#e3ebf7",
                          boxShadow: "0 8px 24px rgba(40,90,180,0.14)",
                          color: NAVY,
                        }
                  }
                >
                  <div className="h-12 w-12 shrink-0" style={{ color: retail ? "#e0a526" : BLUE }}>
                    <FeatureIcon k={f.key} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-extrabold leading-tight">{f.title.join(" ")}</h3>
                    <div className="mt-1.5 h-1 w-12 rounded-full" style={{ background: GOLD_BG }} />
                    <p className="mt-1.5 text-[14px] leading-[1.4]" style={{ color: retail ? "#eaf0fc" : BODY }}>
                      {f.desc.join(" ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* dome + your product image */}
          <div className="relative mt-6">
            <svg viewBox="540 440 830 440" className="h-auto w-full" aria-hidden>
              <SceneBase p="m" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PRODUCT_IMAGE}
              alt="Venator Tioxide TR92 titanium dioxide"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="absolute object-contain object-bottom"
              style={{
                left: `${((PRODUCT_BOX[0] - 540) / 830) * 100}%`,
                top: `${((PRODUCT_BOX[1] - 440) / 440) * 100}%`,
                width: `${(PRODUCT_BOX[2] / 830) * 100}%`,
                height: `${(PRODUCT_BOX[3] / 440) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}