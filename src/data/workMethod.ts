import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Target,
  Code2,
  FileText,
  ShieldCheck,
  TrendingUp,
  BookOpen,
} from "lucide-react";

export type WorkPrinciple = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const workPrinciples: WorkPrinciple[] = [
  {
    title: "Pensamiento crítico",
    description:
      "Antes de escribir código, entiendo el problema real. No todas las soluciones necesitan tecnología compleja.",
    icon: Brain,
  },
  {
    title: "Diseño orientado al problema",
    description:
      "Cada decisión técnica responde a una necesidad concreta del negocio, no a una tendencia.",
    icon: Target,
  },
  {
    title: "Código mantenible",
    description:
      "Escribo código que otros pueden leer, entender y modificar sin depender de mí.",
    icon: Code2,
  },
  {
    title: "Documentación clara",
    description:
      "Registro decisiones, flujos y configuraciones para que el proyecto no dependa de la memoria.",
    icon: FileText,
  },
  {
    title: "Seguridad básica",
    description:
      "Aplico buenas prácticas desde el inicio: validación, manejo de secretos y dependencias auditadas.",
    icon: ShieldCheck,
  },
  {
    title: "Escalabilidad progresiva",
    description:
      "Construyo lo que se necesita hoy con una base que permita crecer sin rehacer todo.",
    icon: TrendingUp,
  },
  {
    title: "Aprendizaje continuo",
    description:
      "Estudio, pruebo y adapto. No me caso con una herramienta — elijo la que mejor resuelve.",
    icon: BookOpen,
  },
];
