import {
  ArrowRight,
  TrendingUp,
  Users,
  MousePointerClick,
  Ticket,
} from "lucide-react";
import { brand } from "../../data/brand";

export function Hero() {
  return (
    <section className="flex min-h-[90vh] items-center px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="space-y-6">
          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Tecnología elegante
            <br />
            para negocios que
            <br />
            quieren <span className="text-emerald">avanzar.</span>
          </h1>
          <p className="max-w-lg text-lg text-medium-gray">{brand.shortBio}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 font-heading text-sm font-medium text-graphite transition-colors hover:bg-emerald-dark"
            >
              Ver soluciones
              <ArrowRight size={16} />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-smoke-white/20 px-6 py-3 font-heading text-sm font-medium text-smoke-white transition-colors hover:border-emerald hover:text-emerald"
            >
              Hablemos de tu proyecto
            </a>
          </div>
        </div>

        {/* Visual — Abstract dashboard */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="rounded-2xl border border-graphite-light/60 bg-graphite-light/40 p-5 shadow-2xl backdrop-blur-sm">
            {/* Top bar */}
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading text-sm font-medium text-smoke-white/90">
                Resumen general
              </span>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-medium-gray/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-medium-gray/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
              </div>
            </div>

            {/* Stats row */}
            <div className="mb-4 grid grid-cols-4 gap-3">
              <StatCard label="Ingresos" value="$68,540" change="+12.7%" />
              <StatCard
                label="Usuarios"
                value="2,450"
                change="+3.2%"
                icon={Users}
              />
              <StatCard
                label="Conversiones"
                value="3.24%"
                change="+8.1%"
                icon={MousePointerClick}
              />
              <StatCard
                label="Tickets"
                value="128"
                change="-4.2%"
                icon={Ticket}
                negative
              />
            </div>

            {/* Chart area */}
            <div className="rounded-xl border border-graphite-light/50 bg-graphite/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-medium-gray">
                  Distribución
                </span>
                <span className="font-mono text-xs text-emerald">Mensual</span>
              </div>
              {/* Mini bar chart */}
              <div className="flex items-end gap-2">
                {chartData.map((h, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-1"
                  >
                    <div
                      className="w-full rounded-sm bg-emerald/70 transition-all"
                      style={{ height: `${h}px` }}
                    />
                    <span className="text-[9px] text-medium-gray/60">
                      {months[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom row */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-graphite-light/50 bg-graphite/60 p-3">
                <div className="mb-1 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald" />
                  <span className="font-mono text-[10px] text-medium-gray">
                    Automatización
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-graphite-light">
                  <div className="h-1.5 w-3/4 rounded-full bg-emerald/80" />
                </div>
              </div>
              <div className="rounded-lg border border-graphite-light/50 bg-graphite/60 p-3">
                <div className="mb-1 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-soft-green" />
                  <span className="font-mono text-[10px] text-medium-gray">
                    Soporte
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-graphite-light">
                  <div className="h-1.5 w-1/2 rounded-full bg-soft-green/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-emerald/5 blur-2xl" />
        </div>

        {/* Mobile visual (simplified) */}
        <div className="mt-4 block sm:mt-0 lg:hidden" aria-hidden="true">
          <div className="rounded-xl border border-graphite-light/50 bg-graphite-light/30 p-4">
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Ingresos" value="$68,540" change="+12.7%" />
              <StatCard
                label="Usuarios"
                value="2,450"
                change="+3.2%"
                icon={Users}
              />
            </div>
            <div className="mt-3 flex items-end gap-1.5">
              {chartData.map((h, i) => (
                <div
                  key={i}
                  className="flex flex-1 flex-col items-center gap-0.5"
                >
                  <div
                    className="w-full rounded-sm bg-emerald/60"
                    style={{ height: `${Math.round(h * 0.6)}px` }}
                  />
                  <span className="text-[8px] text-medium-gray/50">
                    {months[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  change,
  icon: Icon,
  negative = false,
}: {
  label: string;
  value: string;
  change: string;
  icon?: typeof TrendingUp;
  negative?: boolean;
}) {
  return (
    <div className="rounded-lg border border-graphite-light/50 bg-graphite/60 p-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-mono text-[10px] text-medium-gray">{label}</span>
        {Icon && <Icon size={12} className="text-medium-gray/60" />}
      </div>
      <span className="block font-heading text-sm font-bold text-smoke-white">
        {value}
      </span>
      <span
        className={`font-mono text-[10px] ${negative ? "text-medium-gray" : "text-emerald"}`}
      >
        {change}
      </span>
    </div>
  );
}

const chartData = [32, 45, 28, 56, 42, 68, 52, 74, 48, 62, 55, 70];
const months = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
