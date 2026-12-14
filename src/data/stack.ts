export type StackCategory = { category: string; items: string[] };
export const stack: StackCategory[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue",
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Laravel", "PHP", "Python", "APIs REST"],
  },
  { category: "Datos", items: ["PostgreSQL", "MySQL", "SQLite", "Supabase"] },
  {
    category: "Cloud",
    items: ["Cloudflare Workers", "Cloudflare Pages", "D1", "R2", "Vercel"],
  },
  {
    category: "Automatización",
    items: [
      "Gemini API",
      "WhatsApp Cloud API",
      "Telegram Bot API",
      "Webhooks",
      "n8n",
    ],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "Vitest", "Playwright", "Figma", "Linux"],
  },
];
