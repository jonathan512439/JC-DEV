import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoSvg from "../../assets/logos/logo.svg";
import { navigationLinks } from "../../data/navigation";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 z-50 w-full border-b border-graphite-light/50 bg-graphite/95 backdrop-blur-sm">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
        aria-label="Navegación principal"
      >
        <a href="/" aria-label="Inicio">
          <img src={logoSvg} alt="JC-DEV" className="h-8" />
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-medium-gray transition-colors hover:text-emerald"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contacto"
          className="hidden rounded-full border border-emerald px-4 py-2 text-sm text-emerald hover:bg-emerald hover:text-graphite sm:inline-block"
        >
          Hablemos
        </a>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="text-smoke-white md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-graphite-light/50 bg-graphite px-6 py-4 md:hidden">
          <ul className="space-y-1">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm text-medium-gray hover:bg-graphite-light hover:text-emerald"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
