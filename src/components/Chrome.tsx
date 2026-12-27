import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Cube, useScrollY } from "./kit";

/* ---------------- Preloader ---------------- */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 2000);
      setProgress(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(onDone, 1000);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const blocks = 10;
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-sky via-[#d9eeff] to-sand"
      style={leaving ? { animation: "wipeUp 1s cubic-bezier(.8,0,.2,1) forwards" } : undefined}
    >
      <div className="relative mb-10">
        <Cube size={84} spin />
        <div className="absolute -bottom-8 left-1/2 h-3 w-24 -translate-x-1/2 rounded-full bg-black/10 blur-md" />
      </div>
      <div className="font-mc text-2xl tracking-wider text-ink">Blockfolio</div>
      <div className="mt-6 flex gap-1.5">
        {Array.from({ length: blocks }).map((_, i) => (
          <span
            key={i}
            className={`h-4 w-4 border border-black/10 transition-all duration-300 ${progress >= ((i + 1) / blocks) * 100 ? "scale-100 bg-grass shadow-[inset_0_-3px_0_rgba(0,0,0,.18)]" : "scale-90 bg-white/60"}`}
          />
        ))}
      </div>
      <div className="mt-4 font-mc text-[10px] uppercase tracking-[0.35em] text-dirt-deep">Generating world {progress}%</div>
    </div>
  );
}

/* ---------------- Custom block cursor ---------------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    let hover = false;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      hover = !!t.closest("a,button,input,[data-hover]");
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x - 4}px,${y - 4}px,0)`;
      if (ring.current) {
        const s = hover ? 1.9 : 1;
        ring.current.style.transform = `translate3d(${rx - 16}px,${ry - 16}px,0) scale(${s}) rotate(${hover ? 45 : 0}deg)`;
        ring.current.style.background = hover ? "rgba(107,175,93,.18)" : "transparent";
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 bg-grass-deep" />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[89] h-8 w-8 border-2 border-grass-deep/70 transition-[background,scale] duration-200"
      />
    </>
  );
}

/* ---------------- Scroll progress ---------------- */
export function ScrollProgress() {
  const y = useScrollY();
  const [h, setH] = useState(1);
  useEffect(() => {
    const u = () => setH(document.documentElement.scrollHeight - window.innerHeight);
    u();
    window.addEventListener("resize", u);
    const i = setInterval(u, 1500);
    return () => {
      window.removeEventListener("resize", u);
      clearInterval(i);
    };
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[70] h-1 w-full">
      <div
        className="h-full origin-left bg-gradient-to-r from-grass-deep via-grass to-[#c8f0b8]"
        style={{ transform: `scaleX(${Math.min(1, y / h)})` }}
      />
    </div>
  );
}

/* ---------------- Ambient sky: drifting clouds + falling leaves ---------------- */
export function Ambient() {
  const clouds = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        top: 4 + i * 13 + (i % 2) * 4,
        w: 120 + ((i * 53) % 130),
        dur: 70 + ((i * 17) % 60),
        delay: -((i * 23) % 70),
        op: 0.35 + (i % 3) * 0.15,
      })),
    [],
  );
  const leaves = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: (i * 73) % 100,
        size: 6 + ((i * 7) % 9),
        dur: 14 + ((i * 5) % 14),
        delay: -((i * 3) % 20),
        sx: ((i % 2 ? 1 : -1) * (30 + ((i * 11) % 80))),
        c: i % 4 === 0 ? "#f7b6cf" : i % 3 === 0 ? "#8fd37d" : "#6baf5d",
      })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#b9e0ff] via-[#dff1ff] to-[#f5e6d3]">
      {clouds.map((c, i) => (
        <div
          key={i}
          className="cloud"
          style={{ top: `${c.top}%`, width: c.w, height: c.w * 0.38, opacity: c.op, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
        />
      ))}
      {leaves.map((l, i) => (
        <span
          key={i}
          className="absolute top-0 opacity-0"
          style={{
            left: `${l.left}%`,
            width: l.size,
            height: l.size,
            background: l.c,
            boxShadow: "inset 0 -2px 0 rgba(0,0,0,.15)",
            animation: `fall ${l.dur}s linear ${l.delay}s infinite`,
            ["--sx" as string]: `${l.sx}px`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- Navigation ---------------- */
const LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
];

export function Nav({ ready }: { ready: boolean }) {
  const y = useScrollY();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const scrolled = y > 60;

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ready]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed left-1/2 top-4 z-50 w-[min(1180px,calc(100%-1.5rem))] -translate-x-1/2 transition-all duration-700 ${ready ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"}`}
    >
      <div
        className={`glass flex items-center justify-between rounded-3xl px-4 transition-all duration-500 sm:px-6 ${scrolled ? "py-2 shadow-[0_20px_50px_-20px_rgba(40,80,40,.35)]" : "py-3.5 shadow-[0_10px_40px_-25px_rgba(40,80,40,.25)]"}`}
      >
        <button onClick={() => go("home")} className="group flex items-center gap-3" data-hover>
          <Cube size={26} className="transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110" />
          <span className="font-mc text-lg text-ink">Blockfolio</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`relative rounded-xl px-4 py-2 text-[13px] font-medium transition-colors ${active === l.id ? "text-grass-ink" : "text-ink/70 hover:text-ink"}`}
            >
              {l.label}
              <span
                className={`absolute bottom-1 left-1/2 h-[3px] -translate-x-1/2 bg-grass transition-all duration-500 ${active === l.id ? "w-5" : "w-0"}`}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => go("contact")} className="btn-primary hidden items-center gap-2 rounded-2xl px-5 py-2.5 text-[13px] font-semibold sm:inline-flex">
            Let&apos;s Build <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/70 md:hidden"
          >
            <span className={`h-0.5 w-5 bg-ink transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <div
        className={`glass mt-2 overflow-hidden rounded-3xl transition-all duration-500 md:hidden ${open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"}`}
      >
        <div className="flex flex-col p-3">
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="rounded-xl px-4 py-3 text-left font-mc text-sm hover:bg-grass/15">
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
