import { useState, type FormEvent } from "react";
import { IMG } from "../data";
import { ArrowLeft, ArrowRight, ArrowUpRight, Cube, Eyebrow, Play, Reveal, useParallax } from "./kit";

const PALETTE = [
  { hex: "#6BAF5D", n: "Grass" },
  { hex: "#B57A4E", n: "Dirt" },
  { hex: "#F5E6D3", n: "Sand" },
  { hex: "#A7D8FF", n: "Sky" },
  { hex: "#F9FAFB", n: "Snow" },
];

export function DesignSystem() {
  const [toast, setToast] = useState<string | null>(null);
  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setToast(hex);
    setTimeout(() => setToast(null), 1800);
  };
  return (
    <section className="relative px-3 py-12 sm:px-6">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 rounded-[2.5rem] border border-white bg-snow/85 p-8 shadow-[0_40px_90px_-45px_rgba(60,90,40,.4)] backdrop-blur-xl md:grid-cols-[1.3fr_1fr_1.2fr] md:gap-0 md:p-12">
          <div className="md:pr-10">
            <div className="font-mc text-[10px] uppercase tracking-[0.35em] text-ink/70">Color Palette</div>
            <div className="mt-6 flex flex-wrap gap-3">
              {PALETTE.map((c) => (
                <button key={c.hex} onClick={() => copy(c.hex)} className="group text-left" aria-label={`Copy ${c.hex}`}>
                  <span
                    className="block h-16 w-14 rounded-xl border border-black/5 shadow-md transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-3 group-hover:shadow-xl"
                    style={{ background: c.hex }}
                  />
                  <span className="mt-2 block font-mc text-[9px] text-ink/60">{c.hex}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:border-x md:border-ink/10 md:px-10">
            <div className="font-mc text-[10px] uppercase tracking-[0.35em] text-ink/70">Typography</div>
            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-5">
                <span className="font-mc text-5xl text-ink">Aa</span>
                <div>
                  <div className="font-mc text-sm text-ink">Minecraftia</div>
                  <div className="text-xs text-ink/50">(Headings)</div>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-5xl font-light text-ink/45">Aa</span>
                <div>
                  <div className="text-sm font-semibold text-ink">Inter</div>
                  <div className="text-xs text-ink/50">(Body &amp; UI)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:pl-10">
            <div className="font-mc text-[10px] uppercase tracking-[0.35em] text-ink/70">UI Components</div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold">
                Primary Button <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button className="rounded-full border border-grass-deep/70 px-5 py-3 text-xs font-semibold text-grass-ink transition-all hover:bg-grass hover:text-white">Secondary</button>
            </div>
            <div className="mt-5 flex items-center gap-3">
              {[<ArrowLeft key="l" />, <ArrowRight key="r" />, <Play key="p" />].map((ic, i) => (
                <button key={i} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 bg-white transition-all hover:-translate-y-1 hover:border-grass hover:bg-grass hover:text-white">
                  {ic}
                </button>
              ))}
              <div className="ml-3 flex items-center gap-2">
                <span className="h-2 w-5 rounded-full bg-grass" />
                <span className="h-2 w-2 rounded-full bg-ink/15" />
                <span className="h-2 w-2 rounded-full bg-ink/15" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      {toast && (
        <div className="fixed bottom-8 left-1/2 z-[80] flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-sm text-white shadow-2xl" style={{ animation: "toastIn .4s both" }}>
          <span className="h-3 w-3" style={{ background: toast }} />
          Copied {toast}
        </div>
      )}
    </section>
  );
}

export function Contact() {
  const [ref, off] = useParallax<HTMLDivElement>(0.1);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setSent(true);
  };
  return (
    <section id="contact" className="relative px-3 pb-10 pt-16 sm:px-6 lg:pt-24">
      <Reveal dir="zoom" className="mx-auto max-w-[1280px]">
        <div ref={ref} className="relative overflow-hidden rounded-[2.5rem] bg-[#1d2a1b] shadow-[0_60px_120px_-50px_rgba(20,50,20,.7)]">
          <img src={IMG.cherry} alt="" aria-hidden className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover opacity-70" style={{ transform: `translateY(${off}px)` }} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#14210f]/90 via-[#1d2a1b]/60 to-transparent" />

          <div className="pointer-events-none absolute right-10 top-10 hidden animate-float lg:block"><Cube size={64} spin /></div>
          <div className="pointer-events-none absolute bottom-16 right-[26%] hidden animate-float lg:block" style={{ animationDelay: "-3s" }}><Cube size={34} spin /></div>

          <div className="relative z-10 max-w-2xl p-8 sm:p-14 lg:p-20">
            <Eyebrow><span className="text-sand">Commission</span></Eyebrow>
            <h2 className="mt-6 font-mc text-4xl leading-[1.15] text-white sm:text-6xl">
              Let&apos;s build<br />
              something <span className="shimmer-text !bg-[linear-gradient(90deg,#8fd37d,#e8ffd8,#8fd37d,#e8ffd8,#8fd37d)] [background-size:200%_100%]">legendary</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
              Limited commissions each season. Share your vision and receive a considered reply within 48 hours.
            </p>

            {sent ? (
              <div className="mt-10 flex items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl" style={{ animation: "blockPop .6s both" }}>
                <Cube size={36} spin />
                <div>
                  <div className="font-mc text-lg">World request received</div>
                  <div className="mt-1 text-sm text-white/70">We&apos;ll write to {email} shortly.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-10 flex max-w-lg flex-col gap-3 rounded-[1.75rem] border border-white/25 bg-white/10 p-2 backdrop-blur-xl sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="min-w-0 flex-1 rounded-2xl bg-transparent px-5 py-4 text-sm text-white outline-none placeholder:text-white/50"
                />
                <button className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-sm font-semibold">
                  Start a Project <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto mt-12 flex max-w-[1280px] flex-col items-center justify-between gap-6 border-t border-ink/10 px-2 pt-8 text-sm text-ink/60 sm:flex-row">
        <div className="flex items-center gap-3">
          <Cube size={22} />
          <span className="font-mc text-base text-ink">Blockfolio</span>
        </div>
        <div className="flex gap-6">
          {["Home", "Projects", "About", "Journal", "Contact"].map((l) => (
            <button key={l} onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })} className="transition-colors hover:text-grass-deep">
              {l}
            </button>
          ))}
        </div>
        <div>&copy; 2026 Blockfolio. Build small ideas into big worlds.</div>
      </footer>
    </section>
  );
}
