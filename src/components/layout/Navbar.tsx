import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "../../data/navigation";
import logoSvg from "../../assets/logos/logo.svg";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-graphite-light/50 bg-graphite/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" aria-label="JC-DEV Solutions — Inicio">
          <img src={logoSvg} alt="JC-DEV Solutions" className="h-8" />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 lg:flex">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`font-body text-sm transition-colors hover:text-emerald ${
                  location.pathname === link.href
                    ? "text-emerald"
                    : "text-smoke-white/80"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Desktop */}
        <Link
          to="/#contacto"
          className="hidden rounded-full border border-emerald px-5 py-2 font-heading text-sm font-medium text-emerald transition-colors hover:bg-emerald hover:text-graphite lg:inline-block"
        >
          Hablemos
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          className="text-smoke-white lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="border-t border-graphite-light/50 bg-graphite lg:hidden"
          role="navigation"
          aria-label="Menú móvil"
        >
          <ul className="flex flex-col gap-1 px-6 py-4">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-graphite-light ${
                    location.pathname === link.href
                      ? "text-emerald"
                      : "text-smoke-white/80"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                to="/#contacto"
                onClick={() => setMobileOpen(false)}
                className="block rounded-full border border-emerald px-5 py-3 text-center font-heading text-sm font-medium text-emerald transition-colors hover:bg-emerald hover:text-graphite"
              >
                Hablemos
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
