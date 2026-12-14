import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { projects, type Project } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProjectLinks } from "../components/ui/ProjectLinks";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundPage />;
  return <CaseStudy project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
  usePageMeta({
    title: project.title + " · Caso de estudio",
    description: project.description,
  });
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#proyectos"
          className="inline-flex items-center gap-2 text-sm text-medium-gray hover:text-emerald"
        >
          <ArrowLeft size={16} /> Volver a proyectos
        </Link>
        <div className="mt-10 border-b border-graphite-light pb-10">
          <p className="font-mono text-sm text-emerald">
            {project.status} / {project.type}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-medium-gray">
            {project.description}
          </p>
          <div className="mt-7">
            <ProjectLinks
              title={project.title}
              links={project.links}
              size="lg"
            />
          </div>
        </div>
        <div className="grid gap-10 py-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald">
              Mi rol
            </p>
            <p className="mt-3 text-medium-gray">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald">
              Tecnologías
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-graphite-light px-2 py-1 font-mono text-xs text-medium-gray"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-graphite-light bg-graphite-light/15 p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald">
            Alcance destacado
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="text-sm text-medium-gray">
                → {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-sm text-medium-gray">
          Caso de estudio en evolución. Las decisiones, capturas y métricas se
          documentarán a medida que el proyecto avance.
        </p>
      </div>
    </section>
  );
}
