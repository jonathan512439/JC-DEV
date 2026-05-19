import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "Página no encontrada",
    description: "La página que buscas no existe o fue movida.",
  });

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="text-center">
        <span className="font-mono text-6xl font-bold text-emerald">404</span>
        <h1 className="mt-4 font-heading text-2xl font-bold">
          Página no encontrada
        </h1>
        <p className="mt-2 text-medium-gray">
          La ruta que buscas no existe o fue movida.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 font-heading text-sm font-medium text-graphite transition-colors hover:bg-emerald-dark"
        >
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
