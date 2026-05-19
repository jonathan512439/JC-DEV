import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-graphite text-smoke-white">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-16 rounded-lg bg-emerald px-4 py-2 font-heading text-sm font-medium text-graphite transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pt-[73px]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
