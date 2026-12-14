# AGENTS.md — JC-DEV Solutions Web

## 1. Propósito del proyecto

Este repositorio contiene el sitio web oficial de **JC-DEV Solutions**, una marca personal/profesional orientada a crear soluciones web, productos SaaS y automatizaciones para negocios cotidianos.

El proyecto debe funcionar como una base profesional y escalable para construir presencia digital, autoridad técnica, portafolio comercial y perfil profesional.

La web inicial tendrá dos páginas principales:

| Ruta | Propósito |
|---|---|
| `/` | Portafolio comercial de JC-DEV Solutions. Enfocado en servicios, soluciones, casos/demo y conversión de clientes. |
| `/perfil` | Perfil profesional del desarrollador bajo la marca JC-DEV Solutions. Enfocado en habilidades, stack, proyectos, GitHub, LinkedIn y trayectoria. |

Este proyecto no debe tratarse como una landing improvisada. Debe tratarse como el inicio de una marca tecnológica real.

---

## 2. Identidad de marca

### Nombre oficial

**JC-DEV Solutions**

### Eslogan oficial

**Soluciones web para negocios que quieren avanzar.**

### Bio corta oficial

**Desarrollo soluciones web, SaaS y automatizaciones para ayudar a negocios cotidianos a vender mejor, ordenar procesos y ahorrar tiempo.**

### Posicionamiento

JC-DEV Solutions no debe comunicar únicamente “hago páginas web”.

Debe comunicar:

> Diseño y desarrollo soluciones digitales útiles para negocios reales que necesitan ordenar procesos, ahorrar tiempo, vender mejor y avanzar tecnológicamente.

### Personalidad de marca

La marca debe sentirse:

- Moderna.
- Seria.
- Elegante.
- Confiable.
- Juvenil.
- Técnica.
- Accesible.
- Premium, pero no inalcanzable.
- Clara para clientes no técnicos.

Debe evitar sentirse:

- Como una agencia genérica.
- Como una empresa grande falsa.
- Como una marca gamer.
- Como una marca robótica o demasiado “IA”.
- Como una plantilla barata.
- Como un portafolio desordenado de estudiante.

---

## 3. Paleta oficial

Usar consistentemente esta paleta:

| Token | Hex | Uso principal |
|---|---:|---|
| Graphite | `#111827` | Fondo principal, texto fuerte, navegación, footer, tarjetas oscuras. |
| Emerald | `#10B981` | CTAs, acentos, líneas, íconos, estados activos, palabras destacadas. |
| Smoke White | `#F9FAFB` | Fondos claros, texto sobre fondos oscuros, secciones limpias. |
| Medium Gray | `#6B7280` | Texto secundario, bordes, metadatos, estados neutros. |
| Soft Green | `#D1FAE5` | Fondos suaves, badges secundarios, detalles de apoyo. |

### Regla crítica de color

No cambiar la paleta oficial sin autorización explícita.

No introducir azules, morados, rojos, amarillos u otros acentos en componentes principales salvo que sean parte de una demo/proyecto mostrado dentro del portafolio y estén claramente aislados.

---

## 4. Tipografías oficiales

Usar fuentes locales mediante `@fontsource`.

| Tipo | Fuente | Uso |
|---|---|---|
| Headings | Space Grotesk | Títulos, hero, secciones importantes, navegación destacada. |
| Body | Inter | Párrafos, listas, botones, cards, contenido general. |
| Code / microcopy técnica | JetBrains Mono | Etiquetas técnicas, snippets, badges de stack, rutas, comandos. |

---

## 5. Stack técnico aprobado

El proyecto debe usar:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- React Router.
- Motion.
- Lucide React.
- Vitest.
- Testing Library.
- ESLint.
- Prettier.

### Prohibido por defecto

No agregar sin autorización:

- Backend.
- Base de datos.
- Autenticación.
- CMS.
- Pasarela de pagos.
- Panel administrativo.
- Librerías UI pesadas.
- Analítica invasiva.
- Integraciones de IA.
- Formularios que simulan envío exitoso sin backend real.

---

## 6. Arquitectura esperada

La estructura recomendada es:

```txt
src/
  assets/
    logos/
    images/
    icons/

  components/
    layout/
      Navbar.tsx
      Footer.tsx
      PageShell.tsx

    ui/
      Button.tsx
      Card.tsx
      Badge.tsx
      Container.tsx
      SectionTitle.tsx

    sections/
      Hero.tsx
      Services.tsx
      Process.tsx
      Projects.tsx
      TechStack.tsx
      ContactCTA.tsx

  data/
    brand.ts
    navigation.ts
    services.ts
    projects.ts
    profile.ts
    stack.ts

  pages/
    PortfolioPage.tsx
    ProfessionalProfilePage.tsx
    NotFoundPage.tsx

  routes/
    AppRouter.tsx

  styles/
    globals.css

  App.tsx
  main.tsx
```

### Reglas de arquitectura

- No concentrar toda la interfaz en `App.tsx`.
- No duplicar contenido textual en múltiples componentes.
- Centralizar servicios, proyectos, datos de marca y stack en `src/data`.
- Mantener componentes pequeños y reutilizables.
- Usar TypeScript de forma estricta.
- Evitar `any` salvo justificación explícita.
- No introducir lógica innecesaria para la primera versión.

---

## 7. Rutas iniciales

Las rutas iniciales son:

| Ruta | Página |
|---|---|
| `/` | `PortfolioPage` |
| `/perfil` | `ProfessionalProfilePage` |
| `*` | `NotFoundPage` |

Rutas futuras posibles:

```txt
/servicios
/casos
/contacto
/blog
/soluciones
```

No crear rutas futuras hasta que exista necesidad real o instrucción explícita.

---

## 8. Principios de diseño

La interfaz debe seguir estos principios:

- Diseño oscuro dominante con detalles en verde esmeralda.
- Alto contraste.
- Mucho espacio negativo.
- Tarjetas limpias.
- Bordes sutiles.
- Microinteracciones moderadas.
- Secciones claras.
- Diseño responsive desde móvil.
- Nada recargado.
- Nada infantil.
- Nada excesivamente futurista.

### Animaciones

Usar Motion de forma sutil para:

- Aparición de secciones.
- Hover suave de tarjetas.
- Transiciones del menú móvil.
- Entradas del hero.

Evitar:

- Rebotes exagerados.
- Fondos animados pesados.
- Elementos giratorios.
- Animaciones que distraen del mensaje comercial.

---

## 9. Accesibilidad

El sitio debe usar HTML semántico:

```txt
header
nav
main
section
article
footer
button
a
```

Reglas mínimas:

- Una sola etiqueta `h1` por página.
- Navegación usable con teclado.
- Focus visible.
- Contraste suficiente.
- Botones para acciones.
- Links para navegación.
- `alt` descriptivo en imágenes informativas.
- `alt=""` en imágenes decorativas.
- Menú móvil accesible.

---

## 10. SEO básico

Cada página debe tener:

- Título claro.
- Descripción clara.
- Jerarquía semántica.
- Contenido real, no solo frases decorativas.
- Mensaje de valor entendible.

La página principal debe responder:

1. ¿Qué es JC-DEV Solutions?
2. ¿Qué problemas resuelve?
3. ¿Qué servicios ofrece?
4. ¿Cómo trabaja?
5. ¿Cómo contactar?

La página `/perfil` debe responder:

1. ¿Qué perfil profesional representa?
2. ¿Qué tecnologías maneja?
3. ¿Qué tipo de proyectos desarrolla?
4. ¿Cómo trabaja?
5. ¿Dónde ver GitHub/LinkedIn/contacto?

---

## 11. Calidad y validaciones obligatorias

Antes de finalizar una tarea importante, ejecutar:

```bash
npm run typecheck
npm run build
npm run test:run
npm run format:check
npm run audit:prod
```

Si algún comando no existe todavía, crearlo o explicar por qué aún no aplica.

Si falla un comando:

1. Mostrar el error relevante.
2. Explicar la causa.
3. Corregir si está dentro del alcance.
4. Volver a ejecutar.

---

## 12. Seguridad mínima

Aunque el proyecto sea frontend estático:

- No commitear secretos.
- No commitear `.env` con datos reales.
- Usar `.env.example` si se requiere.
- No fingir formularios funcionales.
- No agregar paquetes innecesarios.
- Ejecutar `npm audit --omit=dev` antes de producción.

---

## 13. Convención de commits

Usar Conventional Commits:

```txt
chore:
feat:
fix:
docs:
style:
refactor:
test:
build:
ci:
```

Ejemplos:

```txt
chore: initialize vite react project
feat: add brand theme tokens
feat: add portfolio landing page
feat: add professional profile page
fix: improve mobile navigation contrast
docs: add deployment guide
```

---

## 14. Despliegue

El sitio se publica en Vercel (proyecto `jc-dev-solutions-web`, equipo `jc-dev2`).

- Cada push a `main` ejecuta `.github/workflows/deploy-vercel.yml`, que valida tipos, hace el build y despliega a producción.
- Los pull requests a `main` generan una vista previa.
- El workflow necesita el secreto de repositorio `VERCEL_TOKEN`.
- Despliegue manual de respaldo: `vercel deploy --prod --scope jc-dev2`.

Configuración de build: `npm run build`, salida en `dist`.

---

## 15. Comportamiento esperado del agente IA

El agente debe trabajar como un frontend engineer senior.

Antes de modificar código debe:

1. Leer este archivo.
2. Leer los skills en `docs/skills`.
3. Revisar estructura actual.
4. Entender el objetivo de la tarea.
5. Evitar cambios fuera de alcance.

Después de modificar debe reportar:

```txt
Resumen
Archivos modificados
Comandos ejecutados
Resultado de validaciones
Riesgos pendientes
Siguiente paso recomendado
```

---

## 16. Regla final

Este proyecto representa una marca profesional. Cada decisión debe mejorar:

- Confianza.
- Claridad.
- Conversión.
- Mantenibilidad.
- Coherencia visual.
- Proyección profesional.

Si una decisión no aporta a esos objetivos, debe evitarse.
