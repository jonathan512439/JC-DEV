import { ArrowRight, Check } from "lucide-react";
import { services } from "../data/services";
import { brand } from "../data/brand";
import { usePageMeta } from "../hooks/usePageMeta";

export function SolutionsPage() {
  usePageMeta({
    title: "JC-DEV SOLUTIONS · Productos y sistemas",
    description:
      "JC-DEV SOLUTIONS crea productos web, sistemas internos y automatizaciones para problemas reales.",
  });
  return (
    <>
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-sm text-emerald">
            JC-DEV SOLUTIONS / STUDIO
          </p>
          <h1 className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl">
            Software con propósito para negocios y equipos que quieren avanzar.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-medium-gray">
            {brand.shortBio} JC-DEV SOLUTIONS es la marca desde la que convierto
            problemas operativos en productos digitales claros, medibles y
            escalables.
          </p>
          <a
            href="mailto:jhonatan.charca@sistemas.edu.bo"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-graphite"
          >
            Hablemos de una idea <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section className="border-y border-graphite-light/50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-sm text-emerald">01 / CAPABILITIES</p>
          <h2 className="mt-3 font-heading text-3xl font-bold">
            Qué puede hacer JC-DEV
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-xl border border-graphite-light bg-graphite-light/15 p-6"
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
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-emerald">02 / WORKING MODEL</p>
            <h2 className="mt-3 font-heading text-3xl font-bold">
              De la idea a una versión que se puede usar.
            </h2>
          </div>
          <ul className="space-y-4">
            {[
              "Entender el problema y el contexto.",
              "Definir una primera versión concreta.",
              "Diseñar la experiencia y la arquitectura.",
              "Construir, probar y desplegar.",
              "Medir, aprender y mejorar.",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-medium-gray"
              >
                <Check size={17} className="text-emerald" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
