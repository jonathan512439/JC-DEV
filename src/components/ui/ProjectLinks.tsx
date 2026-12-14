import { ExternalLink, FolderGit2, Play } from "lucide-react";
import type { ProjectLink } from "../../data/projects";

const icons = { site: ExternalLink, repo: FolderGit2, demo: Play } as const;

type ProjectLinksProps = {
  title: string;
  links?: ProjectLink[];
  size?: "sm" | "lg";
};

export function ProjectLinks({ title, links, size = "sm" }: ProjectLinksProps) {
  if (!links?.length) return null;
  const large = size === "lg";
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = icons[link.kind];
        const primary = large && link.kind === "site";
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${link.label}: ${title} (se abre en una pestaña nueva)`}
            className={`inline-flex items-center gap-2 rounded-full border font-medium transition-colors ${
              large ? "px-5 py-3 text-sm" : "px-3 py-1.5 text-xs"
            } ${
              primary
                ? "border-emerald bg-emerald text-graphite hover:bg-soft-green"
                : "border-graphite-light text-smoke-white/80 hover:border-emerald hover:text-emerald"
            }`}
          >
            <Icon size={large ? 16 : 14} aria-hidden="true" />
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
