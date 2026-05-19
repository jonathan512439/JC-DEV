import { services } from "../../data/services";

export function Services() {
  return (
    <section
      id="servicios"
      className="border-t border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Nuestras soluciones
          </h2>
          <p className="mt-3 text-medium-gray">
            Servicios diseñados para negocios que necesitan tecnología clara,
            útil y lista para crecer.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-graphite-light/50 bg-graphite-light/20 p-6 transition-all hover:border-emerald/40 hover:bg-graphite-light/40"
            >
              <service.icon
                className="mb-4 text-emerald transition-transform group-hover:scale-110"
                size={28}
              />
              <h3 className="mb-2 font-heading text-base font-medium text-smoke-white">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-medium-gray">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
