import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Cloud,
  Cog,
  LayoutDashboard,
  Rocket,
  RefreshCcw,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Soluciones web",
    description:
      "Sitios y aplicaciones web rápidas, modernas y diseñadas para convertir visitantes en clientes.",
    icon: Globe,
  },
  {
    title: "SaaS",
    description:
      "Plataformas escalables en la nube que resuelven problemas específicos de tu industria.",
    icon: Cloud,
  },
  {
    title: "Automatización",
    description:
      "Flujos inteligentes que eliminan tareas repetitivas y ahorran horas de trabajo cada semana.",
    icon: Cog,
  },
  {
    title: "Sistemas internos",
    description:
      "Paneles y herramientas internas para ordenar operaciones, inventarios o equipos.",
    icon: LayoutDashboard,
  },
  {
    title: "Landing pages",
    description:
      "Páginas de aterrizaje optimizadas para campañas, lanzamientos y captación de clientes.",
    icon: Rocket,
  },
  {
    title: "Digitalización de procesos",
    description:
      "Transformamos procesos manuales en flujos digitales claros, medibles y escalables.",
    icon: RefreshCcw,
  },
];
