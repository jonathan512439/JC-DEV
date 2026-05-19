import { stack } from "../../data/stack";

export function ProfileStack() {
  return (
    <section className="border-t border-graphite-light/50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Stack tecnológico
          </h2>
          <p className="mt-3 text-medium-gray">
            Tecnologías con las que trabajo para construir soluciones reales.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-graphite-light/40 bg-graphite-light/10 p-5"
            >
              <h3 className="mb-4 font-heading text-sm font-medium text-smoke-white/90">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-graphite-light/50 bg-graphite/60 px-3 py-1.5 font-mono text-xs text-smoke-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
