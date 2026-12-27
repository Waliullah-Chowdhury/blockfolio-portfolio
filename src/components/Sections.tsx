import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { IMG, PROJECTS } from "../data";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CountUp,
  Cube,
  Eyebrow,
  ICONS,
  PixelArt,
  Reveal,
  useParallax,
} from "./kit";

/* ---------------- 3D tilt card with glare ---------------- */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, on: false });
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setS({ rx: (0.5 - py) * max * 2, ry: (px - 0.5) * max * 2, gx: px * 100, gy: py * 100, on: true });
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => setS({ rx: 0, ry: 0, gx: 50, gy: 50, on: false })}
      className={`relative ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) scale(${s.on ? 1.02 : 1})`,
        transition: s.on ? "transform .1s linear" : "transform .8s cubic-bezier(.2,.8,.2,1)",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{ opacity: s.on ? 1 : 0, background: `radial-gradient(circle at ${s.gx}% ${s.gy}%, rgba(255,255,255,.5), transparent 55%)` }}
      />
    </div>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee() {
  const words = ["Architecture", "Landscapes", "Worldbuilding", "Lighting", "Storytelling", "Redstone", "Atmosphere", "Craft"];
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w) => (
        <div key={w + k} className="flex items-center gap-10">
          <span className="font-mc text-lg uppercase tracking-[0.2em] text-ink/80 sm:text-2xl">{w}</span>
          <Cube size={14} />
        </div>
      ))}
    </div>
  );
  return (
    <div className="relative my-6 overflow-hidden border-y border-dirt/25 bg-sand/60 py-5 backdrop-blur">
      <div className="flex w-max" style={{ animation: "marquee 38s linear infinite" }}>
        {row("a")}
        {row("b")}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#eaf5ff] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#eaf5ff] to-transparent" />
    </div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const [pRef, off] = useParallax<HTMLDivElement>(0.06);
  const toContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="about" className="relative px-3 py-20 sm:px-6 lg:py-28">
      <div ref={pRef} className="mx-auto max-w-[1180px] rounded-[2.5rem] border border-white/80 bg-snow/80 p-6 shadow-[0_40px_90px_-40px_rgba(60,90,40,.35)] backdrop-blur-xl sm:p-10 lg:p-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* images */}
          <Reveal dir="left">
            <div className="relative pb-12 pr-10 sm:pr-16" style={{ transform: `translateY(${off * -0.6}px)` }}>
              <Tilt className="overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(40,60,30,.55)] ring-4 ring-white">
                <img src={IMG.house} alt="Voxel cottage with glowing lanterns in a flower meadow" className="aspect-[4/3] w-full object-cover transition-transform duration-[1500ms] hover:scale-110" />
              </Tilt>
              <div className="absolute bottom-0 right-0 w-[42%] animate-float" style={{ animationDuration: "7s" }}>
                <Tilt className="overflow-hidden rounded-3xl shadow-[0_25px_50px_-15px_rgba(40,60,30,.6)] ring-4 ring-white" max={14}>
                  <img src={IMG.creeper} alt="Voxel creeper" className="aspect-square w-full object-cover" />
                </Tilt>
              </div>
              <div className="absolute -left-4 top-6 hidden sm:block" style={{ animation: "float 5s ease-in-out infinite" }}>
                <div className="glass rounded-2xl px-4 py-3 shadow-xl">
                  <div className="font-mc text-xl text-grass-ink"><CountUp to={18} suffix="y" /></div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-ink/50">of craft</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* copy */}
          <div className="relative lg:border-l lg:border-ink/15 lg:pl-14">
            <Reveal><Eyebrow>About Me</Eyebrow></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-mc text-4xl leading-[1.15] text-ink sm:text-5xl">
                A Creative<br />
                <span className="text-grass-deep">Builder</span>
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
                Designing, developing and bringing ideas to life, one block at a time. Every commission is shaped with obsessive patience &mdash; from the first foundation stone to the final beam of light.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <ul className="mt-6 space-y-3">
                {["Bespoke worlds for studios & brands", "Cinematic lighting and atmosphere", "White-glove delivery and support"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm text-ink/80">
                    <span className="h-2.5 w-2.5 bg-grass shadow-[inset_0_-2px_0_rgba(0,0,0,.2)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={480}>
              <button onClick={toContact} className="group mt-9 inline-flex items-center gap-3 border-b-2 border-ink pb-1 text-sm font-semibold text-ink">
                Know More
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
              </button>
            </Reveal>

            <div className="pointer-events-none absolute -bottom-6 right-0 hidden origin-bottom-left opacity-70 sm:block lg:-right-4" style={{ animation: "swing 4s ease-in-out infinite" }}>
              <PixelArt {...ICONS.pickaxe} size={120} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects accordion ---------------- */
export function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = PROJECTS.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 5200);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section id="projects" className="relative px-3 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal><Eyebrow>Featured Projects</Eyebrow></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-mc text-4xl leading-[1.15] text-ink sm:text-5xl lg:text-6xl">
                Worlds worth <span className="text-grass-deep">wandering</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} dir="right">
            <div className="flex items-center gap-4">
              <span className="font-mc text-sm text-ink/60">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              {[
                { l: <ArrowLeft />, f: () => setActive((active - 1 + n) % n), a: "Previous" },
                { l: <ArrowRight />, f: () => setActive((active + 1) % n), a: "Next" },
              ].map((b) => (
                <button key={b.a} aria-label={b.a} onClick={b.f} className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-grass hover:bg-grass hover:text-white hover:shadow-lg">
                  {b.l}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="mt-12">
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="flex h-[760px] flex-col gap-3 md:h-[560px] md:flex-row md:gap-4">
            {PROJECTS.map((p, i) => {
              const on = i === active;
              return (
                <article
                  key={p.id}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  data-hover
                  className="group relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[1.75rem] bg-sky shadow-[0_25px_50px_-25px_rgba(30,60,30,.5)] ring-1 ring-white/70 transition-[flex] duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)]"
                  style={{ flex: on ? "6 1 0%" : "1 1 0%" }}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms]"
                    style={{ transform: on ? "scale(1.06)" : "scale(1.3)", filter: on ? "none" : "saturate(.85) brightness(.92)" }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-700 ${on ? "opacity-100" : "opacity-60"}`} />

                  {/* collapsed label */}
                  <div className={`absolute inset-0 flex items-end p-5 transition-opacity duration-500 md:justify-center ${on ? "opacity-0" : "opacity-100 delay-300"}`}>
                    <span className="font-mc text-sm text-white drop-shadow md:[text-orientation:mixed] md:[writing-mode:vertical-rl] md:rotate-180">{p.title}</span>
                  </div>

                  {/* expanded */}
                  <div className={`absolute inset-x-0 bottom-0 p-6 text-white transition-all duration-700 sm:p-8 ${on ? "translate-y-0 opacity-100 delay-500" : "pointer-events-none translate-y-8 opacity-0"}`}>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur-md">{p.tag}</span>
                      <span className="font-mc text-xs text-white/70">{p.year}</span>
                    </div>
                    <h3 className="mt-4 font-mc text-2xl leading-tight sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">{p.desc}</p>
                    <button className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-all hover:gap-4 hover:bg-grass hover:text-white">
                      View Project <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className={`absolute left-5 top-5 font-mc text-xs text-white/80 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {/* autoplay progress */}
                  {on && !paused && <span key={active} className="absolute bottom-0 left-0 h-1 bg-grass" style={{ animation: "grow 5.2s linear forwards" }} />}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Craft / services ---------------- */
const CRAFT = [
  { icon: "grass", t: "World Design", d: "Terrain, biomes and rhythm composed like a master plan, never a copy of what came before." },
  { icon: "chest", t: "Architecture", d: "Estates, citadels and quiet cottages built with a jeweller's attention to every block." },
  { icon: "torch", t: "Light & Mood", d: "Cinematic lighting and atmosphere that make a build feel inhabited and alive." },
  { icon: "diamond", t: "White-glove Delivery", d: "Seamless handover, documentation and dedicated support long after launch." },
] as const;

export function Craft() {
  return (
    <section className="relative px-3 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><Eyebrow center>The Craft</Eyebrow></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-mc text-4xl leading-[1.15] text-ink sm:text-5xl">Obsessive detail. <span className="text-grass-deep">Effortless wonder.</span></h2>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT.map((c, i) => (
            <Reveal key={c.t} delay={i * 120} dir="zoom">
              <Tilt className="group h-full rounded-[1.75rem] border border-white bg-white/75 p-7 shadow-[0_30px_60px_-35px_rgba(50,80,40,.5)] backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_40px_70px_-30px_rgba(79,138,63,.55)]" max={7}>
                <div className="font-mc text-xs text-dirt">0{i + 1}</div>
                <div className="mt-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-sand/70 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6" style={{ transform: "translateZ(40px)" }}>
                  <PixelArt {...ICONS[c.icon]} size={46} />
                </div>
                <h3 className="mt-6 font-mc text-lg text-ink">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{c.d}</p>
                <div className="mt-6 h-1 w-10 bg-grass transition-all duration-500 group-hover:w-full" />
              </Tilt>
            </Reveal>
          ))}
        </div>

        {/* numbers */}
        <Reveal delay={100} className="mt-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-ink/10 lg:grid-cols-4">
            {[
              { n: 12, s: "M+", l: "Blocks placed" },
              { n: 240, s: "+", l: "Worlds delivered" },
              { n: 64, s: "", l: "Awards & features" },
              { n: 100, s: "%", l: "Obsession" },
            ].map((s) => (
              <div key={s.l} className="bg-snow/90 px-6 py-8 text-center backdrop-blur">
                <div className="font-mc text-3xl text-grass-ink sm:text-4xl"><CountUp to={s.n} suffix={s.s} /></div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-ink/50">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Journal + quote banner ---------------- */
export function Journal() {
  const [ref, off] = useParallax<HTMLDivElement>(0.18);
  const words = "Build small ideas into big worlds.".split(" ");
  const entries = [
    { d: "Mar 2026", t: "Why lighting is the soul of a build", r: "6 min" },
    { d: "Jan 2026", t: "Designing a citadel in a single weekend", r: "9 min" },
    { d: "Nov 2025", t: "Notes on patience, blocks and craft", r: "4 min" },
  ];
  return (
    <section id="journal" className="relative px-3 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <Reveal dir="zoom">
          <div ref={ref} className="relative flex min-h-[520px] items-center overflow-hidden rounded-[2.5rem] shadow-[0_50px_100px_-40px_rgba(30,60,40,.55)] ring-1 ring-white/70">
            <img src={IMG.mountains} alt="Panoramic voxel mountains and forest" className="absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover" style={{ transform: `translateY(${off}px)` }} />
            <div className="absolute inset-0 bg-gradient-to-r from-snow/95 via-snow/55 to-transparent" />
            <div className="relative z-10 p-8 sm:p-14 lg:p-20">
              <svg viewBox="0 0 24 24" className="h-12 w-12 text-grass" fill="currentColor"><path d="M4 10h5v5H6.5C6.5 17 7.5 18 9 18v2c-3 0-5-2-5-5zm9 0h5v5h-2.5c0 2 1 3 2.5 3v2c-3 0-5-2-5-5z" /></svg>
              <Quote words={words} />
              <div className="mt-8 flex items-center gap-4">
                <span className="h-0.5 w-20 bg-ink" />
                <span className="font-mc text-[10px] uppercase tracking-[0.35em] text-ink/60">Our Philosophy</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Reveal><Eyebrow>Journal</Eyebrow></Reveal>
            <Reveal delay={120}><h3 className="mt-5 font-mc text-3xl leading-tight text-ink sm:text-4xl">Notes from the workshop</h3></Reveal>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {entries.map((e, i) => (
              <Reveal key={e.t} delay={i * 120}>
                <a href="#journal" onClick={(ev) => ev.preventDefault()} className="group flex items-center justify-between gap-4 py-6 transition-all duration-500 hover:px-4">
                  <div className="flex items-baseline gap-6">
                    <span className="hidden w-20 font-mc text-xs text-dirt sm:block">{e.d}</span>
                    <span className="font-mc text-base text-ink transition-colors group-hover:text-grass-deep sm:text-lg">{e.t}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="hidden text-xs text-ink/50 sm:block">{e.r} read</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition-all duration-300 group-hover:rotate-45 group-hover:border-grass group-hover:bg-grass group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote({ words }: { words: string[] }) {
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 });
    io.observe(ref);
    return () => io.disconnect();
  }, [ref]);
  return (
    <p ref={setRef} className="mt-6 max-w-md font-mc text-3xl leading-[1.3] text-ink sm:text-5xl">
      {words.map((w, i) => (
        <span key={i} className="mr-[0.3em] inline-block overflow-hidden align-bottom">
          <span
            className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{ transform: seen ? "none" : "translateY(110%)", transitionDelay: `${i * 140}ms` } as CSSProperties}
          >
            {w}
          </span>
        </span>
      ))}
    </p>
  );
}
