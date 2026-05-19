import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function ContactCTA() {
  return (
    <section
      id="contacto"
      className="border-t border-graphite-light/50 px-6 py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-2xl font-bold md:text-3xl">
          ¿Tu negocio sigue trabajando de forma manual?
        </h2>
        <p className="mt-4 text-medium-gray">
          Hablemos de una solución simple, moderna y adaptada a tu realidad.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:hola@jcdevsolutions.com"
            className="inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3 font-heading text-sm font-medium text-graphite transition-colors hover:bg-emerald-dark"
          >
            Hablemos de tu proyecto
            <ArrowRight size={16} />
          </a>
          <Link
            to="/perfil"
            className="inline-flex items-center gap-2 rounded-full border border-smoke-white/20 px-7 py-3 font-heading text-sm font-medium text-smoke-white transition-colors hover:border-emerald hover:text-emerald"
          >
            Ver perfil profesional
          </Link>
        </div>
      </div>
    </section>
  );
}
