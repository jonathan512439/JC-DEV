import { experience, journey } from "../../data/profile";

export function Process() {
  return (
    <section
      id="logros"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">06 / EXPERIENCE</p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Experiencia aplicada
        </h2>
        <p className="mt-3 max-w-2xl text-medium-gray">
          Proyectos donde la formación se convirtió en software, investigación y
          productos funcionales.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {experience.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-graphite-light bg-graphite-light/15 p-6"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-emerald">
                {item.label}
              </p>
              <h3 className="mt-3 font-heading text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-medium-gray">
                {item.description}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <p className="font-mono text-sm text-emerald">07 / JOURNEY</p>
          <h2 className="mt-3 font-heading text-2xl font-bold">
            Una trayectoria en construcción
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {journey.map((item) => (
              <article
                key={item.step}
                className="border-l border-emerald/50 pl-4"
              >
                <span className="font-mono text-xs text-emerald">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-sm font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-medium-gray">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
