import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "Página no encontrada · JC-DEV",
    description: "La página que buscas no existe.",
  });
  return (
    <section className="flex min-h-[60vh] items-center px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">404 / NOT FOUND</p>
        <h1 className="mt-4 font-heading text-4xl font-bold">
          Esta ruta todavía no existe.
        </h1>
        <p className="mt-4 max-w-xl text-medium-gray">
          Regresa al inicio para conocer el perfil, los proyectos y el trabajo
          de JC-DEV.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald px-5 py-3 text-sm text-emerald hover:bg-emerald hover:text-graphite"
        >
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
      </div>
    </section>
  );
}
