import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  ShieldAlert,
  EyeOff,
  Repeat,
  BarChart3,
  MessageCircle,
} from "lucide-react";

export type Problem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const problems: Problem[] = [
  {
    title: "Procesos manuales",
    description:
      "Tareas que se hacen a mano, una y otra vez, sin automatización ni orden claro.",
    icon: ClipboardList,
  },
  {
    title: "Desorden en pedidos o clientes",
    description:
      "Información dispersa en hojas de cálculo, chats o cuadernos sin conexión entre sí.",
    icon: ShieldAlert,
  },
  {
    title: "Falta de presencia digital",
    description:
      "Sin sitio web, sin canal claro para que nuevos clientes te encuentren.",
    icon: EyeOff,
  },
  {
    title: "Tareas repetitivas",
    description:
      "Horas invertidas en lo mismo cada día: copiar datos, enviar correos, generar reportes.",
    icon: Repeat,
  },
  {
    title: "Falta de reportes",
    description:
      "Sin datos claros para tomar decisiones. No sabes qué funciona y qué no.",
    icon: BarChart3,
  },
  {
    title: "Dependencia de WhatsApp o Excel",
    description:
      "El negocio depende de herramientas que no fueron diseñadas para gestionar operaciones.",
    icon: MessageCircle,
  },
];
