export type ProjectLink = {
  label: string;
  href: string;
  kind: "site" | "repo" | "demo";
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  status: string;
  type: string;
  stack: string[];
  links?: ProjectLink[];
  featured?: boolean;
  role: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "bap-shop",
    title: "BAP SHOP",
    description:
      "E-commerce de sneakers en Oruro con catálogo, pedidos, administración y operación desplegada en producción.",
    status: "En producción",
    type: "Proyecto propio",
    featured: true,
    role: "Producto, arquitectura y desarrollo full stack",
    stack: ["Vue", "TypeScript", "Cloudflare Pages", "Workers", "D1", "R2"],
    highlights: [
      "Storefront y panel administrativo",
      "Pedidos conectados con WhatsApp",
      "Catálogo y medios optimizados",
      "Seguridad, pruebas y operaciones",
    ],
    links: [
      { label: "Visitar sitio", href: "https://bab-shop.com", kind: "site" },
      {
        label: "Código",
        href: "https://github.com/jonathan512439/BAP_SHOP_WEB",
        kind: "repo",
      },
    ],
  },
  {
    slug: "pacha",
    title: "PACHA",
    description:
      "Plataforma que lleva los avisos oficiales del Senamhi a comunidades del Altiplano de Oruro por WhatsApp y Telegram, recibe reportes de falta de agua o forraje y registra cada entrega del municipio en un mapa público.",
    status: "Desplegado",
    type: "Hackathon · noviembre 2026",
    featured: true,
    role: "Producto, arquitectura y desarrollo full stack",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Gemini API",
      "Leaflet",
      "Telegram Bot API",
      "Vercel",
    ],
    highlights: [
      "Avisos de helada, sequía y nevada con pasos concretos",
      "Reportes por audio desde la comunidad",
      "Mapa público de reportes para el municipio",
      "Registro y confirmación de entregas",
    ],
    links: [
      {
        label: "Visitar sitio",
        href: "https://pacha-lilac.vercel.app",
        kind: "site",
      },
      {
        label: "Probar el bot",
        href: "https://pacha-lilac.vercel.app/probar",
        kind: "demo",
      },
      {
        label: "Código",
        href: "https://github.com/jonathan512439/PACHA",
        kind: "repo",
      },
    ],
  },
  {
    slug: "contacto-hogar",
    title: "Contacto Hogar",
    description:
      "Tienda digital con catálogo, reservas, administración y gestión segura de medios sobre infraestructura Cloudflare.",
    status: "En producción",
    type: "MVP funcional",
    role: "Arquitectura, experiencia de usuario y desarrollo full stack",
    stack: [
      "SvelteKit",
      "TypeScript",
      "Cloudflare Workers",
      "D1",
      "R2",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      "Catálogo y detalle de productos",
      "Reservas y lista de interés",
      "Administración protegida",
      "Pruebas y operación cloud",
    ],
    links: [
      {
        label: "Visitar sitio",
        href: "https://contactohogar.com",
        kind: "site",
      },
    ],
  },
  {
    slug: "inventaria",
    title: "InventarIA",
    description:
      "SaaS de inventario donde el usuario define sus columnas, toma una foto del producto y Gemini completa los campos; el resultado queda como borrador editable y se exporta a Excel.",
    status: "MVP desplegado",
    type: "Producto propio",
    role: "Producto, integración de IA y desarrollo full stack",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Gemini API",
      "Cloudflare Pages",
    ],
    highlights: [
      "Plantillas de campos por categoría",
      "Captura con cámara y relleno con IA",
      "Borradores editables antes de confirmar",
      "Exportación a Excel",
    ],
    links: [
      {
        label: "Visitar sitio",
        href: "https://inventaria.pages.dev",
        kind: "site",
      },
      {
        label: "Código",
        href: "https://github.com/jonathan512439/inventaria",
        kind: "repo",
      },
    ],
  },
  {
    slug: "mipuesto",
    title: "MiPuesto",
    description:
      "SaaS donde negocios locales de Bolivia crean su catálogo digital y cierran pedidos por WhatsApp, sin programar ni pagar comisión por venta. MVP en producción con planes desde Bs 100 al mes y 15 días de prueba gratis.",
    status: "En producción",
    type: "SaaS propio",
    role: "Producto, UX y desarrollo full stack",
    stack: ["Next.js", "TypeScript", "Supabase", "Cloudflare Workers"],
    highlights: [
      "Catálogos autogestionables",
      "Productos o servicios",
      "Pedidos por WhatsApp sin comisión",
      "Suscripción con prueba gratuita",
    ],
    links: [
      { label: "Visitar sitio", href: "https://mi-puesto.com", kind: "site" },
      {
        label: "Código",
        href: "https://github.com/jonathan512439/SaaS_MiPuesto",
        kind: "repo",
      },
    ],
  },
  {
    slug: "yapabot",
    title: "YapaBot",
    description:
      "Asistente comercial conversacional para automatizar consultas, seguimiento y atención de negocios mediante WhatsApp.",
    status: "En desarrollo",
    type: "Producto propio",
    role: "Diseño de producto y desarrollo full stack",
    stack: ["Next.js", "TypeScript", "Supabase", "WhatsApp Cloud API"],
    highlights: [
      "Arquitectura multi-tenant",
      "Inventario y pedidos",
      "Webhooks y conversaciones",
    ],
  },
];
