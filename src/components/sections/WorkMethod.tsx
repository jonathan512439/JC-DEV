import { Brain, Code2, Palette, Puzzle, Workflow } from "lucide-react";
const strengths = [
  {
    title: "Arquitectura de sistemas",
    description: "Pienso flujos, límites y datos antes de sumar complejidad.",
    icon: Workflow,
  },
  {
    title: "Diseño de interfaces",
    description: "Convierto funciones en experiencias claras y usables.",
    icon: Palette,
  },
  {
    title: "Resolución de problemas",
    description: "Investigo la causa y construyo soluciones pragmáticas.",
    icon: Puzzle,
  },
  {
    title: "Automatización",
    description: "Conecto herramientas para ahorrar tiempo y reducir errores.",
    icon: Code2,
  },
  {
    title: "Trabajo colaborativo",
    description:
      "Puedo avanzar de forma autónoma y comunicar decisiones al equipo.",
    icon: Brain,
  },
];
export function WorkMethod() {
  return (
    <section
      id="fortalezas"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">04 / STRENGTHS</p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Lo que aporto a cada proyecto
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {strengths.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-graphite-light bg-graphite-light/15 p-5"
            >
              <Icon className="text-emerald" size={24} />
              <h3 className="mt-5 font-heading text-sm font-medium leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-medium-gray">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
