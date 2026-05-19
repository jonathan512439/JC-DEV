export type Project = {
  title: string;
  description: string;
  status: "En producción" | "En desarrollo" | "Demo" | "Pausado";
  type: "Proyecto propio" | "Demo" | "Producto interno";
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "JC-DEV Solutions Web",
    description:
      "Sitio web profesional de la marca. Portafolio comercial y perfil profesional con diseño oscuro, elegante y orientado a conversión.",
    status: "En producción",
    type: "Proyecto propio",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Cloudflare Pages"],
    links: [{ label: "Ver sitio", href: "/" }],
  },
  {
    title: "YapaBOT",
    description:
      "Bot conversacional para negocios locales. Responde preguntas frecuentes, gestiona pedidos básicos y conecta con WhatsApp.",
    status: "En desarrollo",
    type: "Producto interno",
    stack: ["Node.js", "WhatsApp API", "n8n", "PostgreSQL"],
  },
  {
    title: "Automatización de leads",
    description:
      "Flujo automatizado que captura leads desde formularios web, los clasifica y notifica al equipo comercial en tiempo real.",
    status: "En producción",
    type: "Proyecto propio",
    stack: ["n8n", "Google Sheets", "Webhooks", "Email API"],
  },
  {
    title: "Sistema web para negocios locales",
    description:
      "Plataforma interna para gestionar inventario, pedidos y clientes de negocios pequeños con panel de administración simple.",
    status: "En desarrollo",
    type: "Producto interno",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "Portafolio académico",
    description:
      "Proyecto base para explorar patrones de arquitectura frontend, testing y despliegue continuo como ejercicio técnico.",
    status: "Pausado",
    type: "Demo",
    stack: ["Vue", "TypeScript", "Vitest", "GitHub Pages"],
  },
];
