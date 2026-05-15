# Skill 02 — Arquitectura del proyecto

## 1. Objetivo de este skill

Este documento define cómo debe organizarse el proyecto **JC-DEV Solutions Web** para mantener coherencia, escalabilidad y facilidad de mantenimiento.

El agente IA debe usar este documento antes de crear, modificar o reorganizar archivos.

---

## 2. Principio general

Este proyecto debe ser:

- Simple en su primera versión.
- Escalable para futuras páginas.
- Fácil de entender para cualquier desarrollador.
- Separado por responsabilidades.
- Tipado con TypeScript.
- Basado en datos centralizados.
- Sin backend en la primera etapa.

Regla principal:

> No construir complejidad antes de necesitarla.

---

## 3. Stack técnico base

Usar:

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

No agregar más dependencias sin justificación.

---

## 4. Estructura principal esperada

```txt
src/
  assets/
    logos/
    images/
    icons/

  components/
    layout/
    ui/
    sections/

  data/

  pages/

  routes/

  styles/

  App.tsx
  main.tsx
  vite-env.d.ts
```

---

## 5. Carpeta `assets`

Uso:

```txt
src/assets/
  logos/
  images/
  icons/
```

### `assets/logos`

Guardar:

- Logo principal.
- Logo horizontal.
- Isotipo.
- Favicon fuente si se usa dentro del proyecto.

Preferir SVG cuando sea posible.

### `assets/images`

Guardar:

- Mockups.
- Capturas de proyectos.
- Imágenes optimizadas.

No subir imágenes pesadas sin optimizar.

### `assets/icons`

Solo si hay íconos propios.

Para íconos comunes, preferir `lucide-react`.

---

## 6. Carpeta `components/layout`

Contiene componentes estructurales.

Recomendados:

```txt
Navbar.tsx
Footer.tsx
PageShell.tsx
MobileMenu.tsx
```

### `Navbar.tsx`

Responsabilidades:

- Mostrar logo.
- Navegación principal.
- CTA corto.
- Menú móvil.
- Estados activos.

No debe contener contenido de páginas.

### `Footer.tsx`

Responsabilidades:

- Logo.
- Eslogan.
- Links principales.
- Links sociales.
- Contacto básico.
- Copyright.

### `PageShell.tsx`

Responsabilidades:

- Envolver páginas.
- Insertar `Navbar` y `Footer`.
- Manejar layout común.

---

## 7. Carpeta `components/ui`

Contiene componentes reutilizables y pequeños.

Recomendados:

```txt
Button.tsx
Card.tsx
Badge.tsx
Container.tsx
SectionTitle.tsx
GradientText.tsx
IconBadge.tsx
```

### Reglas para componentes UI

- Deben recibir props tipadas.
- No deben tener contenido específico de negocio salvo que sea configurable.
- No deben importar datos desde `src/data`.
- Deben ser reutilizables.

Ejemplo correcto:

```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}
```

Ejemplo incorrecto:

```tsx
export function Button() {
  return <button>Hablemos de tu proyecto</button>;
}
```

Ese texto debe venir por `children`.

---

## 8. Carpeta `components/sections`

Contiene secciones de página.

Recomendados para `/`:

```txt
Hero.tsx
Problems.tsx
Services.tsx
Process.tsx
Projects.tsx
TechStack.tsx
ContactCTA.tsx
```

Recomendados para `/perfil`:

```txt
ProfileHero.tsx
ProfessionalSummary.tsx
ProfileStack.tsx
ProfileProjects.tsx
WorkMethod.tsx
ProfessionalCTA.tsx
```

### Reglas

- Una sección puede importar datos desde `src/data`.
- Una sección puede usar varios componentes UI.
- Evitar secciones de más de 220 líneas.
- Si una sección crece demasiado, dividir en subcomponentes.

---

## 9. Carpeta `data`

Debe centralizar contenido reutilizable.

Archivos recomendados:

```txt
brand.ts
navigation.ts
services.ts
projects.ts
profile.ts
stack.ts
socials.ts
contact.ts
```

### `brand.ts`

Debe contener:

```ts
export const brand = {
  name: "JC-DEV Solutions",
  slogan: "Soluciones web para negocios que quieren avanzar.",
  shortBio: "Desarrollo soluciones web, SaaS y automatizaciones para ayudar a negocios cotidianos a vender mejor, ordenar procesos y ahorrar tiempo.",
};
```

### `navigation.ts`

Debe contener rutas principales.

```ts
export const navigationLinks = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Casos", href: "/#casos" },
  { label: "Perfil", href: "/perfil" },
  { label: "Contacto", href: "/#contacto" },
];
```

### `services.ts`

Debe contener servicios ofrecidos.

### `projects.ts`

Debe contener proyectos reales, demos o casos simulados claramente etiquetados.

No inventar clientes reales.

---

## 10. Carpeta `pages`

Contiene componentes de página.

```txt
PortfolioPage.tsx
ProfessionalProfilePage.tsx
NotFoundPage.tsx
```

### Reglas

Las páginas deben componer secciones.

Ejemplo correcto:

```tsx
export function PortfolioPage() {
  return (
    <>
      <Hero />
      <Problems />
      <Services />
      <Process />
      <Projects />
      <ContactCTA />
    </>
  );
}
```

Ejemplo incorrecto:

```tsx
export function PortfolioPage() {
  return <main>{/* 800 líneas de JSX */}</main>;
}
```

---

## 11. Carpeta `routes`

Debe contener configuración de rutas.

Archivo esperado:

```txt
AppRouter.tsx
```

Ejemplo:

```tsx
import { BrowserRouter, Route, Routes } from "react-router";
import { PageShell } from "../components/layout/PageShell";
import { PortfolioPage } from "../pages/PortfolioPage";
import { ProfessionalProfilePage } from "../pages/ProfessionalProfilePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/perfil" element={<ProfessionalProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
```

Ajustar importación de React Router según versión instalada.

---

## 12. Carpeta `styles`

Archivo esperado:

```txt
globals.css
```

Debe contener:

- Import de Tailwind.
- Import de fuentes si aplica vía CSS.
- Variables CSS de marca si se usan.
- Estilos base del body.
- Selection color.
- Scroll behavior si se desea.

Evitar meter estilos específicos de componentes en CSS global.

---

## 13. Responsabilidad de `App.tsx`

`App.tsx` debe ser mínimo.

Ejemplo:

```tsx
import { AppRouter } from "./routes/AppRouter";

export default function App() {
  return <AppRouter />;
}
```

No poner layout completo en `App.tsx`.

---

## 14. Tipos y modelos

Crear tipos cuando los datos se repiten.

Ejemplo:

```ts
export type Service = {
  title: string;
  description: string;
  icon: string;
  href?: string;
};
```

Los tipos pueden vivir en:

```txt
src/types/
```

Solo crear `src/types` si realmente se necesita.

---

## 15. Política de dependencias

Antes de agregar una dependencia, evaluar:

1. ¿Es necesaria para la versión actual?
2. ¿Se puede resolver con React/Tailwind/Lucide?
3. ¿Está mantenida?
4. ¿Aumenta mucho el bundle?
5. ¿Complica el despliegue estático?

No agregar UI kits completos como Chakra, Material UI o Ant Design en la primera versión.

---

## 16. Política para formularios

Primera versión:

- Contacto por mailto.
- Contacto por WhatsApp link.
- Links a redes.

No implementar un formulario real hasta definir proveedor.

Si se crea un formulario visual, debe aclararse que aún no envía datos o debe estar conectado realmente.

No simular éxito falso.

---

## 17. Política para proyectos/casos

Si no hay clientes reales:

Usar:

- Demos.
- Casos simulados.
- Proyectos propios.
- Prototipos.

Etiquetar correctamente:

```txt
Demo propia
Caso simulado
Proyecto en desarrollo
Producto interno
```

No inventar:

- Clientes reales.
- Resultados numéricos.
- Testimonios.
- Logos de empresas.

---

## 18. Checklist de arquitectura

Antes de cerrar una tarea estructural:

- [ ] No se modificaron archivos fuera de alcance.
- [ ] `App.tsx` sigue simple.
- [ ] Las páginas componen secciones.
- [ ] Los datos repetidos están en `src/data`.
- [ ] Los componentes UI son reutilizables.
- [ ] Los componentes están tipados.
- [ ] No se agregó dependencia innecesaria.
- [ ] Las rutas principales funcionan.
- [ ] El build pasa.
