import { workPrinciples } from "../../data/workMethod";

export function WorkMethod() {
  return (
    <section className="border-t border-graphite-light/50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Forma de trabajo
          </h2>
          <p className="mt-3 text-medium-gray">
            Principios que guían cada proyecto que construyo.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {workPrinciples.map((principle, i) => (
            <div
              key={principle.title}
              className="relative rounded-xl border border-graphite-light/40 bg-graphite-light/10 p-5"
            >
              <span className="absolute right-4 top-4 font-mono text-[10px] text-medium-gray/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <principle.icon size={20} className="mb-3 text-emerald/80" />
              <h3 className="mb-2 font-heading text-sm font-medium text-smoke-white">
                {principle.title}
              </h3>
              <p className="text-xs leading-relaxed text-medium-gray">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
