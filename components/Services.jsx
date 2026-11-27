import { PenTool, Code2, Shapes, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "Interfaces that feel obvious to use, from first sketch to tested prototype.",
    tags: "Research, wireframes, prototypes",
    tint: "bg-lilac"
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Fast, accessible websites and web apps that stay solid on every screen.",
    tags: "Next.js, React, CMS integration",
    tint: "bg-flame"
  },
  {
    icon: Shapes,
    title: "Brand Identity",
    description: "Visual systems that give your brand a clear voice and a consistent look.",
    tags: "Logo, type, colour, guidelines",
    tint: "bg-mint"
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Campaigns that reach the right people and show you what is working.",
    tags: "SEO, content, paid social",
    tint: "bg-cream"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-28">
      <div className="mx-auto grid w-[min(100%-40px,1200px)] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Good ideas deserve great execution.
          </h2>
          <p className="mt-6 max-w-sm leading-8 text-mist">
            Four disciplines under one roof, so your project never gets lost between teams.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 90}>
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-2 p-7 transition-colors hover:border-white/30">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl text-ink ${service.tint}`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-10 text-2xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 leading-7 text-mist">{service.description}</p>
                  <p className="mt-auto pt-6 text-sm text-cream/60">{service.tags}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
