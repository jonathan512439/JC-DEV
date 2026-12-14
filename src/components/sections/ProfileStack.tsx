import { stack } from "../../data/stack";
export function ProfileStack() {
  return (
    <section
      id="stack"
      className="border-b border-graphite-light/50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">02 / TOOLKIT</p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Stack con el que construyo
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <article
              key={group.category}
              className="rounded-xl border border-graphite-light bg-graphite-light/15 p-5"
            >
              <h3 className="font-heading font-semibold text-smoke-white">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-graphite px-2.5 py-1 font-mono text-xs text-medium-gray"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
