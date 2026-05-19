import { problems } from "../../data/problems";

export function Problems() {
  return (
    <section className="border-t border-graphite-light/50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Problemas que resolvemos
          </h2>
          <p className="mt-3 text-medium-gray">
            Si tu negocio enfrenta alguno de estos problemas, podemos ayudarte.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="flex gap-4 rounded-xl border border-graphite-light/40 bg-graphite-light/10 p-5 transition-colors hover:border-emerald/30"
            >
              <div className="flex-shrink-0">
                <problem.icon size={22} className="text-emerald/80" />
              </div>
              <div>
                <h3 className="mb-1 font-heading text-sm font-medium text-smoke-white">
                  {problem.title}
                </h3>
                <p className="text-sm leading-relaxed text-medium-gray">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
