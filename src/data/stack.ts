export type StackCategory = {
  category: string;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    category: "Frontend",
    items: ["React", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Laravel", "APIs REST"],
  },
  {
    category: "Bases de datos",
    items: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    category: "Automatización",
    items: ["n8n", "APIs", "WhatsApp Business", "Google Sheets"],
  },
  {
    category: "Deploy",
    items: ["Cloudflare Pages", "GitHub Pages", "Vercel", "Netlify"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "VSCode", "Figma", "Linux", "Windows"],
  },
];
