import { MapPin, Mail, CheckCircle2 } from "lucide-react";
import { brand } from "../../data/brand";
export function ProfileHero() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-emerald">01 / ABOUT ME</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">
              Jhonatan Charca<span className="text-emerald">.</span>
            </h1>
            <p className="mt-4 text-xl text-medium-gray">
              Desarrollador Full Stack · JC-DEV
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-medium-gray">
              {brand.shortBio} Me interesa resolver problemas complejos con
              software comprensible, interfaces cuidadas y sistemas preparados
              para crecer.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-medium-gray">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-emerald" />
                Oruro, Bolivia
              </span>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-2 hover:text-emerald"
              >
                <Mail size={16} className="text-emerald" />
                {brand.email}
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-graphite-light bg-graphite-light/15 p-6">
            <div className="flex items-center gap-2 text-emerald">
              <CheckCircle2 size={18} /> Disponible para oportunidades
            </div>
            <p className="mt-4 text-sm leading-relaxed text-medium-gray">
              Abierto a proyectos freelance, colaboraciones y oportunidades
              donde pueda aportar en producto, frontend, backend y
              automatización.
            </p>
            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-medium-gray">
                Formación
              </p>
              <p className="mt-2 font-heading text-sm">
                Facultad Nacional de Ingeniería
              </p>
              <p className="text-sm text-medium-gray">
                Ingeniería Informática · Desarrollo de Software
              </p>
            </div>
            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-medium-gray">
                Idiomas
              </p>
              <div className="mt-3 space-y-3">
                <Language name="Español" value="100%" width="w-full" />
                <Language name="Inglés" value="60%" width="w-3/5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Language({
  name,
  value,
  width,
}: {
  name: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span>{name}</span>
        <span className="font-mono text-emerald">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-graphite-light">
        <div className={`h-1.5 rounded-full bg-emerald ${width}`} />
      </div>
    </div>
  );
}
