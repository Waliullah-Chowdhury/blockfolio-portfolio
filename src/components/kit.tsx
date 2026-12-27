import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ---------------- hooks ---------------- */
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/* parallax offset relative to an element's position in viewport */
export function useParallax<T extends HTMLElement>(speed = 0.15) {
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      setOffset(-center * speed);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);
  return [ref, offset] as const;
}

/* ---------------- Reveal ---------------- */
export function Reveal({
  children,
  delay = 0,
  dir = "up",
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  dir?: "up" | "left" | "right" | "zoom";
  className?: string;
  as?: "div" | "section" | "p" | "h2" | "span";
}) {
  const [ref, seen] = useInView<HTMLElement>(0.15);
  const Comp = Tag as "div";
  return (
    <Comp
      ref={ref as React.RefObject<HTMLDivElement>}
      data-dir={dir}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Comp>
  );
}

/* Letter-by-letter animated heading line */
export function Letters({
  text,
  start = 0,
  step = 45,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="letter"
          style={{ animationDelay: `${start + i * step}ms` }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );
}

/* Count up when visible */
export function CountUp({ to, suffix = "", duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------------- Voxel cube ---------------- */
export function Cube({ size = 60, spin = false, className = "", style }: { size?: number; spin?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={`cube-scene ${className}`} style={{ width: size, height: size, ...style }}>
      <div className={`cube ${spin ? "spin" : ""}`} style={{ "--s": `${size}px` } as CSSProperties}>
        <i className="face f-front" />
        <i className="face f-back" />
        <i className="face f-right" />
        <i className="face f-left" />
        <i className="face f-top" />
        <i className="face f-bottom" />
      </div>
    </div>
  );
}

/* ---------------- Pixel art ---------------- */
type Palette = Record<string, string>;
export function PixelArt({ rows, palette, size = 64, className = "" }: { rows: readonly string[]; palette: Readonly<Palette>; size?: number; className?: string }) {
  const h = rows.length;
  const w = rows[0].length;
  return (
    <svg width={size} height={(size * h) / w} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" className={className}>
      {rows.flatMap((row, y) =>
        row.split("").map((c, x) => (palette[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[c]} /> : null)),
      )}
    </svg>
  );
}

export const ICONS = {
  diamond: {
    rows: ["..aaaa..", ".abccba.", "abccccba", "abbccbba", ".abccba.", "..abba..", "...aa...", "........"],
    palette: { a: "#1f8a9a", b: "#3fd0d8", c: "#b6f5f2" },
  },
  grass: {
    rows: ["gggggggg", "gGgggGgg", "bbbbbbbb", "bbdbbbdb", "bbbbbbbb", "bdbbbbbd", "bbbbdbbb", "bbbbbbbb"],
    palette: { g: "#6baf5d", G: "#4f8a3f", b: "#b57a4e", d: "#8a5a36" },
  },
  torch: {
    rows: ["...yy...", "..yooy..", "..yooy..", "...yy...", "...bb...", "...bb...", "...bb...", "...bb..."],
    palette: { y: "#ffe27a", o: "#ff9a2e", b: "#8a5a36" },
  },
  chest: {
    rows: [".bbbbbb.", "bddddddb", "bbbyybbb", "bddyyddb", "bddddddb", "bddddddb", "bbbbbbbb", "........"],
    palette: { b: "#6e4627", d: "#b57a4e", y: "#f2c94c" },
  },
  pickaxe: {
    rows: [
      "..ssssss....",
      ".sSSSSSSs...",
      "ss.....sSs..",
      "s.......sSs.",
      "........sSs.",
      ".......hhsSs",
      "......hh..ss",
      ".....hh.....",
      "....hh......",
      "...hh.......",
      "..hh........",
      ".hh.........",
    ],
    palette: { s: "#9aa3ad", S: "#d6dde3", h: "#b57a4e" },
  },
} as const;

/* ---------------- icons ---------------- */
export function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
export function ArrowLeft({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}
export function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
export function Play({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/* Eyebrow label */
export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="inline-block h-2 w-2 bg-grass animate-[blockPop_.6s_both]" />
      <span className="font-mc text-[10px] uppercase tracking-[0.35em] text-dirt-deep">{children}</span>
      <span className="inline-block h-2 w-2 bg-grass" />
    </div>
  );
}
