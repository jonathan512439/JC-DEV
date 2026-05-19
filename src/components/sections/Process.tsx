import { processSteps } from "../../data/process";

export function Process() {
  return (
    <section className="border-t border-graphite-light/50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Cómo trabajo
          </h2>
          <p className="mt-3 text-medium-gray">
            Un proceso claro, ordenado y sin sorpresas.
          </p>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {processSteps.map((step, i) => (
            <div
              key={step.step}
              className="relative rounded-xl border border-graphite-light/40 bg-graphite-light/10 p-5"
            >
              <span className="mb-2 block font-mono text-xs text-emerald">
                {step.step}
              </span>
              <h3 className="mb-1 font-heading text-sm font-medium text-smoke-white">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-medium-gray">
                {step.description}
              </p>
              {i < processSteps.length - 1 && (
                <div className="absolute -right-2 top-1/2 hidden h-px w-4 bg-emerald/30 xl:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
