"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";



const TAU = Math.PI * 2;
const TILT = 0.37; // camera looks slightly down on the plates
const COS = Math.cos(TILT);
const SIN = Math.sin(TILT);

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);

const POWDERS = [
  { name: "Titanium Dioxide", rgb: [250, 250, 252] },
  { name: "Carbon Black", rgb: [28, 28, 30] },
  { name: "Iron Oxide", rgb: [190, 45, 35] },
  { name: "Yellow Pigment", rgb: [240, 195, 35] },
  { name: "Green Pigment", rgb: [35, 155, 75] },
];
const N = POWDERS.length;

const mix = (c, w) => [lerp(c[0], 255, w), lerp(c[1], 255, w), lerp(c[2], 255, w)];
const rgba = (c, a, k = 1) =>
  `rgba(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0},${a})`;

const hash = (x, y) => {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const vnoise = (x, y) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
};

// Irregular footprint
const footR = (th, R, o) =>
  R * (1 + 0.38 * (vnoise(Math.cos(th) * 1.8 + 5 + o, Math.sin(th) * 1.8 + 9 + o) - 0.5));

// Heap shape: a cone at the angle of repose, with slumps and clumps
const baseHeight = (X, Y, R, H, o) => {
  const r = Math.hypot(X, Y);
  const Rm = footR(Math.atan2(Y, X), R, o);
  if (r >= Rm) return 0;
  const e = R * 0.05;
  const rs = (Math.sqrt(r * r + e * e) - e) / (Math.sqrt(Rm * Rm + e * e) - e);
  const u = clamp(1 - rs);
  const lump = 1 - smooth(0.86, 1, u);
  let h = H * Math.pow(u, 1.0);
  h += H * 0.14 * (vnoise(X * 0.02 + 3 + o, Y * 0.025 + 7) - 0.5) * Math.sqrt(u) * lump;
  h += H * 0.07 * (vnoise(X * 0.07 + 17 + o, Y * 0.07 + 29) - 0.5) * smooth(0, 0.12, u) * lump;
  return Math.max(0, h);
};

// Soft tinted dot for dust puffs and glows
const makeSprite = (c) => {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const g = cv.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, rgba(mix(c, 0.6), 0.9));
  grad.addColorStop(0.4, rgba(c, 0.35));
  grad.addColorStop(1, rgba(c, 0));
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return cv;
};

// Pre-renders one lit, grainy powder heap in the plate's colour
const buildHeap = (R, H, ts, c, o) => {
  const LIM = 1.5 * R;
  const REACH = 1.3 * R;
  const cssW = LIM * 2;
  const oy = H * COS + 0.12 * H;
  const cssH = oy + LIM * SIN + 0.1 * H;
  const ox = cssW / 2;
  const tw = Math.ceil(cssW * ts);
  const th = Math.ceil(cssH * ts);

  const hf = (X, Y) => {
    if (X * X + Y * Y > REACH * REACH) return 0;
    let h = baseHeight(X, Y, R, H, o);
    if (h > 0) {
      const g = smooth(0, 0.06, h / H);
      h += (vnoise(X * 0.3 + 41 + o, Y * 0.3 + 53) - 0.5) * 0.012 * H * g;
      h += (vnoise(X * 0.9 + 61 + o, Y * 0.9 + 71) - 0.5) * 0.007 * H * g;
    }
    return h;
  };

  const img = new ImageData(tw, th);
  const d = img.data;
  const first = new Int32Array(tw).fill(th);

  // light from upper-left, slightly in front
  const lx = -0.5, ly = 0.4, lz = 0.78;
  const ll = Math.hypot(lx, ly, lz);
  const Lx = lx / ll, Ly = ly / ll, Lz = lz / ll;
  const eps = 0.8;
  const step = 0.8 / ts;
  const shade = [c[0] * 0.28, c[1] * 0.28, c[2] * 0.3];
  const lit = mix(c, 0.35);

  for (let ix = 0; ix < tw; ix++) {
    const X = ix / ts - ox;
    const lim2 = REACH * REACH - X * X;
    if (lim2 <= 0) continue;
    const Ymax = Math.sqrt(lim2);
    let top = th;
    for (let Y = Ymax; Y >= -Ymax; Y -= step) {
      const h = hf(X, Y);
      if (h <= 0) continue;
      const row = (oy - h * COS + Y * SIN) * ts;
      if (row >= top) continue;

      const hx = (hf(X + eps, Y) - h) / eps;
      const hy = (hf(X, Y + eps) - h) / eps;
      const nl = Math.sqrt(hx * hx + hy * hy + 1);
      const dif = Math.max(0, (-hx * Lx - hy * Ly + Lz) / nl);
      const hr = h / H;
      const ao = 0.6 + 0.4 * smooth(0, 0.35, hr); // darker at the foot
      const t = clamp((0.12 + 0.95 * dif) * ao);

      let r, g, b;
      if (t < 0.6) {
        const k = t / 0.6;
        r = lerp(shade[0], c[0], k);
        g = lerp(shade[1], c[1], k);
        b = lerp(shade[2], c[2], k);
      } else {
        const k = (t - 0.6) / 0.4;
        r = lerp(c[0], lit[0], k);
        g = lerp(c[1], lit[1], k);
        b = lerp(c[2], lit[2], k);
      }
      // matte powder grain: per-pixel brightness noise + light/dark flecks
      const grain = 0.82 + 0.36 * Math.random();
      r *= grain; g *= grain; b *= grain;
      const rnd = Math.random();
      if (rnd < 0.03) { r += 55; g += 55; b += 55; }
      else if (rnd < 0.07) { r *= 0.7; g *= 0.7; b *= 0.7; }
      const a = smooth(0.0008 * H, 0.014 * H, h) * 255;

      const r0 = Math.max(0, Math.floor(row));
      // the first hit in a column must not smear down to the bottom of the texture
      const end = top === th ? Math.min(th, r0 + 2) : top;
      for (let rr = r0; rr < end; rr++) {
        const p4 = (rr * tw + ix) * 4;
        d[p4] = r; d[p4 + 1] = g; d[p4 + 2] = b; d[p4 + 3] = a;
      }
      if (a > 150 && r0 < first[ix]) first[ix] = r0;
      top = r0;
    }
  }

  const cv = document.createElement("canvas");
  cv.width = tw;
  cv.height = th;
  const g2 = cv.getContext("2d");
  g2.putImageData(img, 0, 0);

  // loose grains breaking up the silhouette
  for (let ix = 0; ix < tw; ix++) {
    if (first[ix] >= th) continue;
    for (let k = 0; k < 3; k++) {
      const gy = first[ix] + (Math.random() + Math.random() - 1.2) * 3 * ts;
      g2.fillStyle = rgba(mix(c, 0.25), rand(0.3, 0.85));
      const s = rand(0.5, 1.3) * ts;
      g2.fillRect(ix + Math.random(), gy, s, s);
    }
  }
  // stray grains on the plate around the foot
  for (let k = 0; k < 700; k++) {
    const a2 = Math.random() * TAU;
    const dd = footR(a2, R, o) * (0.95 + 0.32 * Math.pow(Math.random(), 2));
    const sx = (ox + Math.cos(a2) * dd) * ts;
    const sy = (oy + Math.sin(a2) * dd * SIN) * ts;
    const s = rand(0.5, 1.5) * ts;
    g2.fillStyle = rgba(c, rand(0.3, 0.9), rand(0.8, 1.3));
    g2.fillRect(sx, sy, s, s);
  }
  return { cv, cssW, cssH, ox, oy };
};

const bez3 = (a, b, c, d, u) => {
  const m = 1 - u;
  return m * m * m * a + 3 * m * m * u * b + 3 * m * u * u * c + u * u * u * d;
};

export default function VideoReveal({
  videoSrc = "/Titanium_dioxide_powder_pouring_d264ca45.mp4",
  poster = "/vdo_.webp",
  scrollDistanceVh = 300,
  holdVh = 150,
  className = "",
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const reduce = useReducedMotion();

  const animVh = Math.max(150, scrollDistanceVh);
  const totalVh = animVh + holdVh;
  // progress starts when the section's top is 25% up the screen (LEAD vh before it pins),
  // so the effect is already running while the section scrolls into view
  const LEAD = 25;
  const animEnd = (100 - LEAD + animVh) / (totalVh + 100 - LEAD);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end end"],
  });
  const animProgress = useTransform(scrollYProgress, [0, animEnd], [0, 1], {
    clamp: true,
  });
  const progress = useSpring(animProgress, {
    stiffness: 120,
    damping: 32,
    mass: 0.35,
  });

  // once the plates are set, the whole effect dissolves and the video takes over
  const backdropOpacity = useTransform(progress, [0.84, 0.99], [1, 0]);
  const canvasOpacity = useTransform(progress, [0.86, 0.97], [1, 0]);
  const videoScale = useTransform(progress, [0.8, 1], [1.12, 1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let ts = 1;
    let plates = [];
    let heaps = [];
    let R = 0;
    let H = 0;
    let rebuildTimer = 0;
    const sprites = POWDERS.map((p) => makeSprite(p.rgb));
    const grainCol = POWDERS.map((p) => rgba(mix(p.rgb, 0.2), 1));
    const grainColHi = POWDERS.map((p) => rgba(p.rgb, 1));

    // fine grains, like the previous transition
    const particles = Array.from({ length: 5600 }, (_, i) => {
      const corner = Math.floor(Math.random() * 4);
      return {
      corner,
      dir: corner % 2 ? 1 : -1, // opposite corners spiral in opposite directions
      arm: (i % 3) * (TAU / 3) + rand(-0.35, 0.35), // 3 spiral arms per corner
      turns: rand(1.3, 2.2),
      sAmp: rand(0.025, 0.1), // spiral radius, as a fraction of the screen's short side
      id: i,
      ci: i % N,
      delay: rand(0.0, 0.26),
      dur: rand(0.3, 0.42),
      spread: rand(-0.9, 0.9),
      dist: rand(0.3, 0.85),
      p2x: rand(-1, 1),
      p2y: rand(0.2, 0.5),
      ang: rand(0, TAU),
      rr: Math.sqrt(Math.random()),
      size: rand(0.5, 1.8),
      phase: rand(0, TAU),
      glint: Math.random() < 0.035,
      hi: Math.random() < 0.3,
      };
    });
    // bigger, very faint dust clouds that travel with the grains
    const puffs = Array.from({ length: 70 }, (_, i) => ({
      ...particles[i * 7],
      r: rand(16, 44),
      a: rand(0.05, 0.12),
    }));

    const corners = () => [
      [-10, -10],
      [width + 10, -10],
      [-10, height + 10],
      [width + 10, height + 10],
    ];

    const glint = (x, y, r, a) => {
      ctx.globalAlpha = a;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      ctx.stroke();
    };

    const fillK = (f) => 0.22 + 0.78 * Math.pow(f, 0.8);

    // where a grain is when it is at u (0..1) of its flight
    const path = (q, c, tx, ty, u, t, out) => {
      const cx0 = width * 0.5;
      const cy0 = height * 0.5;
      const base = Math.atan2(cy0 - c[1], cx0 - c[0]) + q.spread * 0.9;
      const m = Math.min(width, height);
      const p1x = c[0] + Math.cos(base) * m * q.dist * 1.5;
      const p1y = c[1] + Math.sin(base) * m * q.dist * 1.5;
      const p2x = tx + q.p2x * width * 0.12;
      const p2y = ty - q.p2y * height;
      // spiral: grains wind around the path in arms, widest mid-flight, tight at both ends
      const r = q.sAmp * m * Math.sin(Math.PI * Math.min(1, u * 1.05));
      const a = q.dir * u * q.turns * TAU + q.arm + t * 0.5 * q.dir;
      out.x = bez3(c[0], p1x, p2x, tx, u) + Math.cos(a) * r + Math.sin(t * 3 + q.phase) * 2;
      out.y = bez3(c[1], p1y, p2y, ty, u) + Math.sin(a) * r * 0.85 + Math.cos(t * 2.6 + q.phase) * 2;
    };

    const drawPlate = (pl, i, a) => {
      const drop = (1 - a) * -70;
      const x = pl.x;
      const y = pl.y + drop;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = "rgba(0,0,0,.4)";
      ctx.beginPath();
      ctx.ellipse(x + pl.rx * 0.05, y + pl.ry * 0.3, pl.rx * 1.02, pl.ry * 1.02, 0, 0, TAU);
      ctx.fill();
      const rim = ctx.createLinearGradient(x - pl.rx, y - pl.ry, x + pl.rx, y + pl.ry);
      rim.addColorStop(0, "#f2f5f9");
      rim.addColorStop(1, "#9eabbd");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.ellipse(x, y, pl.rx, pl.ry, 0, 0, TAU);
      ctx.fill();
      const well = ctx.createRadialGradient(x - pl.rx * 0.25, y - pl.ry * 0.35, 0, x, y, pl.rx);
      well.addColorStop(0, "#dbe2ec");
      well.addColorStop(1, "#8794aa");
      ctx.fillStyle = well;
      ctx.beginPath();
      ctx.ellipse(x, y + pl.ry * 0.04, pl.rx * 0.8, pl.ry * 0.78, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    };

    const A = { x: 0, y: 0 };
    const B = { x: 0, y: 0 };

    const draw = () => {
      if (!width || !height || !plates.length) return;
      const p = reduce ? 1 : clamp(progress.get());
      const t = p * 6;
      const cs = corners();
      const min = Math.min(width, height);

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "lighter";

      // faint corner charge and burst flash
      for (let k = 0; k < 4; k++) {
        const charge = smooth(0, 0.03, p) * (1 - smooth(0.03, 0.09, p));
        const flash = Math.exp(-Math.pow((p - (0.035 + k * 0.01)) / 0.035, 2));
        const a = charge * 0.35 + flash * 0.7;
        if (a > 0.01) {
          const r = min * (0.15 + 0.3 * flash);
          ctx.globalAlpha = clamp(a);
          ctx.drawImage(sprites[(k * 2) % N], cs[k][0] - r, cs[k][1] - r, r * 2, r * 2);
        }
        if (charge > 0.05) {
          for (let g = 0; g < 5; g++) {
            const tw = Math.max(0, Math.sin(t * 4 + g * 2 + k));
            const ox = (k % 2 ? -1 : 1) * (18 + g * 24);
            const oy = (k < 2 ? 1 : -1) * (12 + ((g * 37) % 60));
            glint(cs[k][0] + ox, cs[k][1] + oy, 2 + tw * 4, tw * charge);
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";

      // plate fills (how many grains have landed)
      const fills = new Array(N).fill(0);
      const totals = new Array(N).fill(0);
      for (const q of particles) {
        totals[q.ci]++;
        if ((p - q.delay) / q.dur >= 1) fills[q.ci]++;
      }
      const fill = fills.map((f, i) => clamp(f / totals[i]));
      const plateA = plates.map((_, i) => smooth(0.04 + i * 0.03, 0.28 + i * 0.03, p));

      // plates + heaps
      plates.forEach((pl, i) => {
        if (plateA[i] <= 0.01) return;
        drawPlate(pl, i, plateA[i]);
        const f = fill[i];
        const hp = heaps[i];
        if (f > 0.005 && hp) {
          const k = fillK(f);
          const gx = pl.x;
          const gy = pl.y + pl.ry * 0.06 + (1 - plateA[i]) * -70;
          // contact shadow
          ctx.fillStyle = "rgba(0,0,0,.28)";
          ctx.beginPath();
          ctx.ellipse(gx, gy + 2, R * 1.05 * k, R * 1.0 * SIN * k, 0, 0, TAU);
          ctx.fill();
          ctx.globalAlpha = plateA[i];
          ctx.drawImage(hp.cv, gx - hp.ox * k, gy - hp.oy * k, hp.cssW * k, hp.cssH * k);
          ctx.globalAlpha = 1;
        }
      });

      // dust clouds travelling with the plumes
      ctx.globalCompositeOperation = "lighter";
      for (const q of puffs) {
        const v = (p - q.delay) / q.dur;
        if (v <= 0 || v >= 1) continue;
        const pl = plates[q.ci];
        const u = 1 - Math.pow(1 - v, 1.8);
        const k = fillK(fill[q.ci]);
        path(q, cs[q.corner], pl.x, pl.y - H * COS * k * 0.9, u, t, A);
        const r = q.r * (0.6 + u);
        ctx.globalAlpha = q.a * Math.sin(Math.PI * u);
        ctx.drawImage(sprites[q.ci], A.x - r, A.y - r, r * 2, r * 2);
      }

      // the fine grains: short streaks along their path
      ctx.lineCap = "round";
      for (let i = 0; i < particles.length; i++) {
        const q = particles[i];
        const v = (p - q.delay) / q.dur;
        if (v <= 0 || v >= 1) continue;
        const pl = plates[q.ci];
        const u = 1 - Math.pow(1 - v, 1.8);
        const k = fillK(fill[q.ci]);
        // aim at the apex of the growing heap, with a little scatter
        const tx = pl.x + Math.cos(q.ang) * q.rr * R * 0.22 * k;
        const ty = pl.y - H * COS * k * 0.88 + Math.sin(q.ang) * q.rr * R * 0.1 * k;
        path(q, cs[q.corner], tx, ty, u, t, A);

        const alpha = clamp(Math.min(1, v * 10) * (1 - smooth(0.9, 1, v))) *
          (0.65 + 0.35 * Math.sin(q.phase + t * 2));
        if (alpha < 0.04) continue;
        // tiny round coloured particles, no trails
        ctx.globalAlpha = alpha;
        ctx.fillStyle = q.hi ? grainColHi[q.ci] : grainCol[q.ci];
        ctx.beginPath();
        ctx.arc(A.x, A.y, q.size * 0.75, 0, TAU);
        ctx.fill();
        if (q.glint && u > 0.1 && u < 0.92) {
          const tw = Math.max(0, Math.sin(t * 5 + q.phase * 3));
          if (tw > 0.5) glint(A.x, A.y, 2 + tw * 4, alpha * tw);
        }
      }
      ctx.globalCompositeOperation = "source-over";

      // a few sparkles on each finished heap
      plates.forEach((pl, i) => {
        const f = fill[i];
        if (f < 0.6) return;
        const k = fillK(f);
        const gy = pl.y + pl.ry * 0.06;
        for (let s = 0; s < 4; s++) {
          const ang = (s * 1.9 + i * 0.7) % TAU;
          const rr = 0.2 + ((s * 0.23 + i * 0.11) % 0.55);
          const X = Math.cos(ang) * R * rr;
          const Y = Math.sin(ang) * R * rr;
          const h = baseHeight(X, Y, R, H, i * 37.1);
          const tw = Math.max(0, Math.sin(t * 3.2 + s * 2.1 + i));
          if (tw < 0.6) continue;
          glint(pl.x + X * k, gy + (-h * COS + Y * SIN) * k, 2 + tw * 3.5, tw * 0.9);
        }
      });

      // labels
      const la = smooth(0.7, 0.8, p);
      if (la > 0.01) {
        ctx.globalAlpha = la;
        ctx.fillStyle = "rgba(40,50,65,.85)"; // darker text for white background
        ctx.textAlign = "center";
        ctx.font = `600 ${Math.max(11, Math.min(15, width * 0.012 + 6))}px system-ui, sans-serif`;
        plates.forEach((pl, i) => ctx.fillText(POWDERS[i].name, pl.x, pl.y + pl.ry + 24));
      }
      ctx.globalAlpha = 1;
    };

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ts = Math.min(dpr, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = width * 0.06;
      const slot = (width - pad * 2) / N;
      const rx = Math.min(slot * 0.44, 120);
      plates = POWDERS.map((_, i) => ({
        x: pad + slot * (i + 0.5),
        y: height * 0.64,
        rx,
        ry: rx * SIN * 1.15,
      }));
      R = rx * 0.6;
      H = R * 0.95;
    };

    const rebuild = () => {
      heaps = POWDERS.map((pw, i) => buildHeap(R, H, ts, pw.rgb, i * 37.1));
      draw();
    };

    const resize = () => {
      measure();
      draw();
      clearTimeout(rebuildTimer);
      rebuildTimer = setTimeout(rebuild, heaps.length ? 200 : 0);
    };

    measure();
    rebuild();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    const unsubscribe = progress.on("change", draw);

    return () => {
      clearTimeout(rebuildTimer);
      unsubscribe();
      ro.disconnect();
    };
  }, [progress, reduce]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const pr = v.play();
    if (pr?.catch) pr.catch(() => {});
  }, [videoSrc]);

  return (
    <section
      ref={sectionRef}
      aria-label="Coloured powder scroll reveal"
      className={`relative w-full bg-white ${className} absolute top-0 left-0 z-10`}
      style={{ height: `${totalVh + 100}vh` }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen min-h-[560px] w-full overflow-hidden"
      >
        <motion.video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={reduce ? undefined : { scale: videoScale }}
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: reduce ? 0.72 : backdropOpacity,
            background:
              "radial-gradient(ellipse at 50% 55%, #ffffff 0%, #f5f7fa 45%, #eef1f5 100%)",
          }}
        />
        <motion.canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{ opacity: reduce ? 1 : canvasOpacity }}
        />
      </div>
    </section>
  );
}