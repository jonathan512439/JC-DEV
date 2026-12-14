import { brand } from "../../data/brand";
export function Footer() {
  return (
    <footer className="border-t border-graphite-light/50 bg-graphite">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-8 text-sm text-medium-gray sm:flex-row sm:items-center sm:justify-between">
        <span>
          {brand.name} · {brand.website}
        </span>
        <span>© {new Date().getFullYear()} · Oruro, Bolivia</span>
      </div>
    </footer>
  );
}
