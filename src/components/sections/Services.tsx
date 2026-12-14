import { services } from "../../data/services";

export function Services() {
  return (
    <section
      id="servicios"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">07 / JC-DEV SERVICES</p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Lo que puedo construir contigo
        </h2>
        <p className="mt-3 max-w-2xl text-medium-gray">
          Desde un MVP hasta una operación digital completa, con alcance claro y
          decisiones técnicas proporcionales al problema.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-graphite-light bg-graphite-light/15 p-5"
            >
              <Icon className="text-emerald" size={25} />
              <h3 className="mt-5 font-heading font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
