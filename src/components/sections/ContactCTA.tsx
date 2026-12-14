import { ArrowRight } from "lucide-react";
export function ContactCTA() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border border-graphite-light bg-graphite-light/15 p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm text-emerald">NOW BUILDING</p>
          <h2 className="mt-3 font-heading text-2xl font-bold">
            JC-DEV SOLUTIONS
          </h2>
          <p className="mt-2 max-w-xl text-sm text-medium-gray">
            Una marca propia para crear sistemas web, automatizaciones y
            productos digitales con impacto real.
          </p>
        </div>
        <a
          href="/soluciones"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald px-5 py-3 text-sm text-emerald hover:bg-emerald hover:text-graphite"
        >
          Conocer la marca <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
