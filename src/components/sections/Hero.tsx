import { ArrowDown, Download } from "lucide-react";
import { brand } from "../../data/brand";
export function Hero() {
  return (
    <section className="border-b border-graphite-light/50 px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
        <div>
          <p className="mb-5 font-mono text-sm text-emerald">
            JC-DEV / FULL STACK DEVELOPER
          </p>
          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Construyo productos digitales que convierten ideas en{" "}
            <span className="text-emerald">software útil.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-medium-gray">
            Soy {brand.name}, estudiante de Ingeniería Informática y
            desarrollador full stack desde Oruro, Bolivia. Diseño y desarrollo
            soluciones con criterio técnico, claridad y propósito.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-3 font-heading text-sm font-semibold text-graphite hover:bg-emerald-dark"
            >
              Ver proyectos <ArrowDown size={16} />
            </a>
            <a
              href={brand.cvPath}
              className="inline-flex items-center gap-2 rounded-full border border-graphite-light px-5 py-3 font-heading text-sm text-smoke-white hover:border-emerald"
            >
              <Download size={16} /> Descargar CV
            </a>
          </div>
          <div className="mt-8 flex gap-4">
            <a
              href={brand.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-medium-gray hover:text-emerald"
            >
              GH
            </a>
            <a
              href={brand.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-medium-gray hover:text-emerald"
            >
              in
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-graphite-light bg-graphite-light/20 p-6 font-mono text-sm text-medium-gray">
          <p className="text-emerald">const developer = &#123;</p>
          <p className="pl-4">
            name: <span className="text-soft-green">"Jhonatan Charca"</span>,
          </p>
          <p className="pl-4">
            alias: <span className="text-soft-green">"JC-DEV"</span>,
          </p>
          <p className="pl-4">
            location: <span className="text-soft-green">"Oruro, Bolivia"</span>,
          </p>
          <p className="pl-4">
            focus: <span className="text-soft-green">"Full Stack"</span>,
          </p>
          <p className="pl-4">
            available: <span className="text-emerald">true</span>
          </p>
          <p className="text-emerald">&#125;;</p>
        </div>
      </div>
    </section>
  );
}
