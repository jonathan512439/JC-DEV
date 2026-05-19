import { Code2, Download, ExternalLink } from "lucide-react";
import { brand } from "../../data/brand";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function ProfileHero() {
  return (
    <section className="flex min-h-0 items-center px-6 py-16 lg:min-h-[85vh] lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-1.5">
            <Code2 size={14} className="text-emerald" />
            <span className="font-mono text-xs text-emerald">
              Full-Stack Developer
            </span>
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            Desarrollador web enfocado en crear soluciones digitales útiles para
            negocios <span className="text-emerald">reales.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-medium-gray">
            Trabajo con tecnologías modernas para construir sistemas web,
            productos SaaS y automatizaciones orientadas a resolver problemas
            concretos.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://github.com/jcdevsolutions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-graphite-light/50 px-4 py-2.5 text-sm text-smoke-white/80 transition-colors hover:border-emerald hover:text-emerald"
            >
              <GithubIcon size={16} />
              GitHub
              <ExternalLink size={12} className="opacity-50" />
            </a>
            <a
              href="https://linkedin.com/in/jcdevsolutions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-graphite-light/50 px-4 py-2.5 text-sm text-smoke-white/80 transition-colors hover:border-emerald hover:text-emerald"
            >
              <LinkedinIcon size={16} />
              LinkedIn
              <ExternalLink size={12} className="opacity-50" />
            </a>
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-lg border border-emerald/40 bg-emerald/10 px-4 py-2.5 text-sm text-emerald opacity-70"
              title="CV disponible próximamente"
            >
              <Download size={16} />
              Descargar CV
            </button>
          </div>

          <p className="font-mono text-xs text-medium-gray/60">
            {brand.role} · {brand.name} · {brand.location}
          </p>
        </div>

        {/* Visual — Terminal/Code */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="rounded-2xl border border-graphite-light/60 bg-graphite-light/40 shadow-2xl">
            {/* Terminal header */}
            <div className="flex items-center gap-2 border-b border-graphite-light/50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/60" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/60" />
              <span className="h-3 w-3 rounded-full bg-emerald/60" />
              <span className="ml-3 font-mono text-xs text-medium-gray/70">
                ~/jc-dev/profile
              </span>
            </div>

            {/* Terminal body */}
            <div className="space-y-3 p-5 font-mono text-xs leading-relaxed">
              <Line prompt="cat" file="stack.json">
                <span className="text-medium-gray">{"{"}</span>
                <br />
                <Indent>
                  <Key>frontend</Key>
                  <Val>["React", "TypeScript", "Tailwind", "Next.js"]</Val>
                </Indent>
                <Indent>
                  <Key>backend</Key>
                  <Val>["Node.js", "PostgreSQL", "Supabase"]</Val>
                </Indent>
                <Indent>
                  <Key>tools</Key>
                  <Val>["Vite", "Docker", "Git", "Cloudflare"]</Val>
                </Indent>
                <Indent>
                  <Key>automation</Key>
                  <Val>["n8n", "Webhooks", "Cron jobs"]</Val>
                </Indent>
                <span className="text-medium-gray">{"}"}</span>
              </Line>

              <Line prompt="echo" file="$FOCUS">
                <span className="text-emerald">
                  &quot;Soluciones web para negocios reales&quot;
                </span>
              </Line>

              <Line prompt="echo" file="$STATUS">
                <span className="text-soft-green">
                  &quot;Disponible para nuevos proyectos&quot;
                </span>
              </Line>

              <div className="flex items-center gap-1 pt-1">
                <span className="text-emerald">❯</span>
                <span className="h-3.5 w-1.5 animate-pulse bg-emerald/70" />
              </div>
            </div>
          </div>

          {/* Glow */}
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-emerald/5 blur-2xl" />
        </div>
      </div>
    </section>
  );
}

function Line({
  prompt,
  file,
  children,
}: {
  prompt: string;
  file: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 text-medium-gray/70">
        <span className="text-emerald">❯</span> {prompt}{" "}
        <span className="text-smoke-white/60">{file}</span>
      </div>
      <div className="pl-3">{children}</div>
    </div>
  );
}

function Indent({ children }: { children: React.ReactNode }) {
  return <div className="pl-3">{children}</div>;
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-smoke-white/70">&quot;{children}&quot;: </span>;
}

function Val({ children }: { children: React.ReactNode }) {
  return <span className="text-emerald/80">{children}</span>;
}
