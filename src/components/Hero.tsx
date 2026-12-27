import { useEffect, useState, type MouseEvent } from "react";
import { IMG, PROJECTS } from "../data";
import { ArrowRight, Cube, CountUp, Letters, Play, useScrollY } from "./kit";

function ReelModal({ onClose }: { onClose: () => void }) {
  const slides = [IMG.hero, ...PROJECTS.map((p) => p.img)];
  const titles = ["Blockfolio Reel", ...PROJECTS.map((p) => p.title)];
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 2800);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [onClose, slides.length]);

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" onClick={onClose} style={{ animation: "fadeUp .5s both" }}>
      <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {slides.map((s, k) => (
          <img
            key={k}
            src={s}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
            style={{ opacity: k === i ? 1 : 0, transform: k === i ? "scale(1.12)" : "scale(1)", transition: "opacity 1s, transform 3.4s linear" }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="font-mc text-[10px] uppercase tracking-[0.4em] text-white/70">Reel {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</div>
          <div key={i} className="mt-2 font-mc text-2xl text-white sm:text-4xl" style={{ animation: "fadeUp .8s both" }}>
            {titles[i]}
          </div>
          <div className="mt-5 flex gap-1.5">
            {slides.map((_, k) => (
              <span key={k} className="h-1 flex-1 overflow-hidden bg-white/25">
                <span
                  key={k === i ? `a${i}` : `b${k}`}
                  className={`block h-full bg-grass ${k < i ? "w-full" : "w-0"}`}
                  style={k === i ? { animation: "grow 2.8s linear forwards" } : undefined}
                />
              </span>
            ))}
          </div>
        </div>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 font-mc text-sm text-ink transition hover:scale-110 hover:bg-white">
          X
        </button>
      </div>
    </div>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const y = useScrollY();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [reel, setReel] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
  };

  const goProjects = () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative px-3 pb-10 pt-24 sm:px-6">
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setMouse({ x: 0, y: 0 })}
        className="relative mx-auto min-h-[680px] max-w-[1280px] overflow-hidden rounded-[2rem] bg-sky shadow-[0_50px_100px_-40px_rgba(50,90,50,.45)] ring-1 ring-white/70 sm:rounded-[2.75rem] lg:h-[min(90vh,860px)]"
        style={{ transform: `translateY(${Math.min(y, 800) * 0.04}px)` }}
      >
        {/* background image w/ parallax */}
        <img
          src={IMG.hero}
          alt="Voxel valley with a castle, waterfall and an explorer overlooking the world"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] will-change-transform"
          style={{
            transform: `translate3d(${mouse.x * -14}px, ${mouse.y * -10 + Math.min(y, 900) * 0.12}px, 0) scale(${ready ? 1.1 : 1.25})`,
            transition: "transform 1.8s cubic-bezier(.2,.7,.2,1)",
          }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(249,250,251,.97) 0%, rgba(249,250,251,.9) 32%, rgba(249,250,251,.35) 55%, rgba(249,250,251,0) 72%)" }} />
        <div className="absolute inset-0 bg-snow/50 lg:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-snow/40 to-transparent" />

        {/* floating cubes */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {[
            { s: 46, r: "8%", t: "14%", d: "0s" },
            { s: 30, r: "36%", t: "10%", d: "-2s" },
            { s: 38, r: "4%", t: "58%", d: "-4s" },
          ].map((c, i) => (
            <div key={i} className="absolute animate-float" style={{ right: c.r, top: c.t, animationDelay: c.d, transform: `translate(${mouse.x * 24}px, ${mouse.y * 18}px)`, transition: "transform .6s ease-out" }}>
              <Cube size={c.s} spin />
            </div>
          ))}
        </div>

        {/* content */}
        {ready && (
          <div className="relative z-10 flex h-full flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
            <div className="anim-fade-up flex items-center gap-3" style={{ "--d": "100ms" } as React.CSSProperties}>
              <span className="h-px w-10 bg-dirt" />
              <span className="font-mc text-[10px] uppercase tracking-[0.4em] text-ink/70">A Creative Portfolio</span>
            </div>

            <h1 className="mt-6 font-mc text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[1.08] text-ink [perspective:800px]">
              <span className="block"><Letters text="Build" start={300} /></span>
              <span className="block"><Letters text="Create" start={650} /></span>
              <span className="block text-grass-deep drop-shadow-[0_6px_0_rgba(107,175,93,.25)]">
                <Letters text="Explore" start={1100} />
              </span>
            </h1>

            <p className="anim-fade-up mt-8 max-w-md text-[15px] leading-relaxed text-ink/70 sm:text-base" style={{ "--d": "1700ms" } as React.CSSProperties}>
              A portfolio crafted with the spirit of creativity, exploration and building new ideas &mdash; one deliberate block at a time.
            </p>

            <div className="anim-fade-up mt-9 flex flex-wrap items-center gap-4" style={{ "--d": "1950ms" } as React.CSSProperties}>
              <button onClick={goProjects} className="btn-primary inline-flex items-center gap-3 rounded-2xl px-7 py-4 text-sm font-semibold">
                Explore Projects <ArrowRight />
              </button>
              <button onClick={() => setReel(true)} className="group flex items-center gap-3 text-sm font-medium text-ink">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-ink/30 bg-white/70 transition-all duration-300 group-hover:scale-110 group-hover:border-grass group-hover:bg-grass group-hover:text-white" style={{ animation: "pulseRing 2.2s infinite" }}>
                  <Play className="ml-0.5 h-4 w-4" />
                </span>
                Watch Reel
              </button>
            </div>
          </div>
        )}

        {/* stats */}
        <div className="absolute inset-x-4 bottom-4 z-10 hidden justify-end sm:flex lg:inset-x-8 lg:bottom-8">
          <div className={`glass flex divide-x divide-ink/10 rounded-3xl px-2 py-4 shadow-xl transition-all delay-[2300ms] duration-1000 ${ready ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            {[
              { n: 240, s: "+", l: "Worlds built" },
              { n: 18, s: "", l: "Years crafting" },
              { n: 99, s: "%", l: "Client delight" },
            ].map((s) => (
              <div key={s.l} className="px-6 text-center">
                <div className="font-mc text-2xl text-grass-ink">
                  {ready ? <CountUp to={s.n} suffix={s.s} duration={2200} /> : 0}
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-widest text-ink/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-6 left-6 z-10 hidden items-center gap-3 sm:left-12 sm:flex lg:left-16">
          <div className="relative h-10 w-6 rounded-full border-2 border-ink/40">
            <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 bg-ink/60" style={{ animation: "float 1.8s ease-in-out infinite" }} />
          </div>
          <span className="font-mc text-[9px] uppercase tracking-[0.35em] text-ink/50">Scroll</span>
        </div>
      </div>

      {reel && <ReelModal onClose={() => setReel(false)} />}
    </section>
  );
}
