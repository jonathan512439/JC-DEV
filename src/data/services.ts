import type { LucideIcon } from "lucide-react";
import { Code2, Cog, LayoutDashboard, Rocket } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Productos web",
    description:
      "Aplicaciones y plataformas completas, desde la idea y la interfaz hasta APIs, datos y despliegue.",
    icon: Code2,
  },
  {
    title: "Sistemas internos",
    description:
      "Herramientas para ordenar inventario, documentos, reservas, pedidos y operaciones de equipos.",
    icon: LayoutDashboard,
  },
  {
    title: "Automatización",
    description:
      "Integraciones, webhooks y flujos que reducen tareas repetitivas y conectan herramientas existentes.",
    icon: Cog,
  },
  {
    title: "MVP y evolución",
    description:
      "Primera versión funcional con una base técnica preparada para validar, medir y seguir creciendo.",
    icon: Rocket,
  },
];
