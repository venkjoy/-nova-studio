
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const projects = [
  {
    name: "Lumina",
    category: "E-commerce website",
    description: "A calm shopping experience built around simplicity.",
    image: "/images/lumina.png",
  },
  {
    name: "Vertex",
    category: "SaaS dashboard",
    description: "A clean dashboard that makes complex data easy to read.",
    image: "/images/vertex.png",
  },
  {
    name: "Monochrome",
    category: "Brand identity",
    description: "A bold, minimal identity for a creative brand.",
    image: "/images/monochrome.png",
  },
  {
    name: "Aura",
    category: "Mobile app",
    description: "A mindful daily-routine app with a gentle interface.",
    image: "/images/aura.png",
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="py-28">
      <div className="mx-auto w-[min(100%-40px,1200px)]">

        <Reveal>
          <h2 className="max-w-2xl text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Selected work that turned ideas into results.
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-mist">
            A few recent experiences, brands and products we crafted with purpose.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index % 2 ? 100 : 0}
              className={index % 2 ? "md:mt-20" : ""}
            >
              <a
                href="#contact"
                className="group block"
                aria-label={`${project.name}: ${project.category}`}
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-3 ring-1 ring-white/10">
                  <Image
                    src={project.image}
                    alt={`${project.name} - ${project.category} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-lilac">
                      {project.category}
                    </p>

                    <h3 className="mt-1 text-3xl font-semibold tracking-tight">
                      {project.name}
                    </h3>

                    <p className="mt-2 max-w-sm text-mist">
                      {project.description}
                    </p>
                  </div>

                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 transition-all group-hover:rotate-45 group-hover:border-flame group-hover:bg-flame group-hover:text-ink">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
