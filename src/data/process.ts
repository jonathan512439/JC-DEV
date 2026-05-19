export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Diagnóstico",
    description: "Entiendo tu negocio, tus problemas y tus objetivos reales.",
  },
  {
    step: "02",
    title: "Propuesta",
    description:
      "Te presento una solución clara con alcance, tiempos y costos definidos.",
  },
  {
    step: "03",
    title: "Diseño de solución",
    description:
      "Defino la arquitectura, flujos y experiencia antes de escribir código.",
  },
  {
    step: "04",
    title: "Desarrollo",
    description:
      "Construyo la solución con entregas parciales para que veas progreso real.",
  },
  {
    step: "05",
    title: "Pruebas",
    description:
      "Verifico calidad, rendimiento y que todo funcione como se acordó.",
  },
  {
    step: "06",
    title: "Entrega",
    description:
      "Despliego la solución en producción y te capacito para usarla.",
  },
  {
    step: "07",
    title: "Soporte y mejora",
    description:
      "Acompaño tu producto después del lanzamiento para que siga creciendo.",
  },
];
