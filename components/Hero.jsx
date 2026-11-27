
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const marqueeItems = [
  "UI/UX Design",
  "Web Development",
  "Brand Identity",
  "Digital Marketing",
  "Product Strategy",
  "Motion",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-background relative isolate overflow-hidden"
    >
      <div className="mx-auto grid w-[min(100%-40px,1200px)] items-center gap-16 pb-24 pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pt-28">

        {/* Hero Content */}
        <div>
          <p
            className="hero-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-mist"
            style={{ "--d": "0ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-mint" />
            Taking on new projects for 2027
          </p>

          <h1
            className="hero-rise mt-7 text-[clamp(2.9rem,7.4vw,5.9rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
            style={{ "--d": "120ms" }}
          >
            <span className="text-lilac">NOVA®</span>
            <br />
            We design and build digital products people{" "}
            <span className="text-lilac">
              enjoy using.
            </span>
          </h1>

          <p
            className="hero-rise mt-7 max-w-lg text-lg leading-8 text-mist"
            style={{ "--d": "240ms" }}
          >
            NOVA is a creative digital studio. We bring strategy,
            design and engineering together for ambitious brands.
          </p>

          <div
            className="hero-rise mt-10 flex flex-wrap gap-4"
            style={{ "--d": "360ms" }}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-4 font-semibold text-ink transition-transform hover:-translate-y-1"
            >
              View our work <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold transition-colors hover:border-cream hover:bg-cream hover:text-ink"
            >
              Start a project <ArrowDownRight size={18} />
            </a>
          </div>
        </div>

        {/* Layered Preview Composition */}
        <div
          className="hero-rise relative mx-auto h-[400px] w-full max-w-[460px]"
          style={{ "--d": "300ms" }}
          aria-hidden="true"
        >
          {/* Lumina Preview */}
          <div className="absolute left-0 top-8 w-[62%] -rotate-6 rounded-3xl bg-cream p-5 text-ink shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between text-xs font-bold tracking-widest">
              <span>LUMINA.</span>
              <span className="h-2 w-2 rounded-full bg-flame" />
            </div>

            <p className="mt-6 font-display text-2xl leading-tight">
              Everyday<br />essentials.
            </p>

            <div className="mt-5 h-20 rounded-xl bg-flame/80" />
          </div>

          {/* Vertex Dashboard Preview */}
          <div className="absolute right-0 top-0 w-[56%] rotate-6 rounded-3xl bg-ink-3 p-5 ring-1 ring-white/15 shadow-2xl shadow-black/30">
            <p className="text-xs text-mist">Revenue</p>

            <p className="mt-1 font-display text-2xl font-semibold">
              $48.2k
            </p>

            <div className="mt-4 flex h-16 items-end gap-1.5">
              {[35, 55, 42, 75, 58, 90, 68, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-lilac"
                  style={{
                    height: `${h}%`,
                    opacity: 0.45 + i * 0.07,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Monochrome Preview */}
          <div className="absolute bottom-0 left-[16%] w-[64%] rounded-3xl bg-flame p-5 text-ink shadow-2xl shadow-black/30">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink font-display text-3xl font-bold italic">
                M.
              </span>

              <div>
                <p className="font-display text-xl font-extrabold tracking-tight">
                  MONOCHROME
                </p>
                <p className="text-xs">Less, but better.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disciplines Marquee */}
      <div
        className="relative overflow-hidden border-y border-white/10 bg-ink-2/60 py-5"
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-xl text-mist">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <span className="text-flame">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
