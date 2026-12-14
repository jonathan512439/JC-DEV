import { profile } from "../../data/profile";
export function Problems() {
  return (
    <section
      id="sobre-mi"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="font-mono text-sm text-emerald">02 / ABOUT</p>
          <h2 className="mt-3 font-heading text-3xl font-bold">
            Ingeniería con mentalidad de producto.
          </h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-medium-gray">
          {profile.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-5 sm:grid-cols-4">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-graphite-light bg-graphite-light/15 p-4"
              >
                <p className="font-heading text-xl font-bold text-smoke-white">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-medium-gray">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
