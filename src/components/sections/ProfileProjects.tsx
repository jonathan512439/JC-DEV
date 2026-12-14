import { projects } from "../../data/projects";
import { ProjectLinks } from "../ui/ProjectLinks";

export function ProfileProjects() {
  return (
    <section
      id="proyectos"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">03 / SELECTED WORK</p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Proyectos y productos
        </h2>
        <p className="mt-3 max-w-2xl text-medium-gray">
          Productos propios y MVP funcionales, con enlace al sitio y al código
          cuando es público.
        </p>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className={`group rounded-2xl border bg-graphite-light/15 p-6 transition-colors hover:border-emerald/50 ${project.featured ? "border-emerald/40 lg:col-span-2" : "border-graphite-light"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`font-mono text-xs ${project.status !== "En desarrollo" ? "text-emerald" : "text-medium-gray"}`}
                  >
                    {project.status}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-medium-gray">
                    {project.type}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-medium-gray">
                {project.description}
              </p>
              <p className="mt-3 text-xs text-smoke-white/70">
                Rol: {project.role}
              </p>
              <ul className="mt-4 grid gap-1 text-xs text-medium-gray sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="before:mr-2 before:text-emerald before:content-['→']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-graphite-light px-2 py-1 font-mono text-[11px] text-medium-gray"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <ProjectLinks title={project.title} links={project.links} />
              </div>
              {project.featured && (
                <a
                  href={`/proyectos/${project.slug}`}
                  className="mt-5 inline-block text-sm font-medium text-emerald hover:text-soft-green"
                >
                  Ver caso de estudio →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
