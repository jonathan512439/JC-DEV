import { ExternalLink } from "lucide-react";
import { projects } from "../../data/projects";

const statusColor: Record<string, string> = {
  "En producción": "border-emerald/40 text-emerald",
  "En desarrollo": "border-yellow-400/40 text-yellow-400",
  Demo: "border-medium-gray/40 text-medium-gray",
  Pausado: "border-medium-gray/30 text-medium-gray/60",
};

export function ProfileProjects() {
  return (
    <section className="border-t border-graphite-light/50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Proyectos destacados
          </h2>
          <p className="mt-3 text-medium-gray">
            Proyectos propios, productos internos y demos técnicas.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col rounded-xl border border-graphite-light/40 bg-graphite-light/10 p-5"
            >
              {/* Header */}
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="font-heading text-sm font-medium text-smoke-white">
                  {project.title}
                </h3>
                <span
                  className={`flex-shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${statusColor[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="mb-4 flex-1 text-xs leading-relaxed text-medium-gray">
                {project.description}
              </p>

              {/* Stack */}
              <div className="mb-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-graphite/60 px-2 py-0.5 font-mono text-[10px] text-smoke-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-graphite-light/30 pt-3">
                <span className="font-mono text-[10px] text-medium-gray/50">
                  {project.type}
                </span>
                {project.links && project.links.length > 0 && (
                  <div className="flex gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="inline-flex items-center gap-1 text-[11px] text-emerald/80 transition-colors hover:text-emerald"
                      >
                        {link.label}
                        <ExternalLink size={10} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
