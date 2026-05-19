# JC-DEV Solutions Web

Sitio web profesional de **JC-DEV Solutions** — marca de desarrollo web, productos SaaS y automatizaciones para negocios cotidianos.

## Descripción

Portafolio comercial y perfil profesional diseñado para comunicar servicios, generar confianza y convertir visitantes en clientes. Diseño oscuro, elegante y tecnológico con enfoque mobile-first.

## Stack

| Categoría   | Tecnología                             |
| ----------- | -------------------------------------- |
| Framework   | React 19                               |
| Lenguaje    | TypeScript 6                           |
| Bundler     | Vite 8                                 |
| Estilos     | Tailwind CSS 4                         |
| Routing     | React Router 7                         |
| Animaciones | Motion                                 |
| Iconos      | Lucide React                           |
| Testing     | Vitest + Testing Library               |
| Formato     | Prettier + prettier-plugin-tailwindcss |
| Tipografías | Space Grotesk · Inter · JetBrains Mono |

## Identidad de marca

| Token       | Hex       | Uso                            |
| ----------- | --------- | ------------------------------ |
| Graphite    | `#111827` | Fondo principal                |
| Emerald     | `#10B981` | Acentos, CTAs, estados activos |
| Smoke White | `#F9FAFB` | Texto sobre fondos oscuros     |
| Medium Gray | `#9CA3AF` | Texto secundario               |
| Soft Green  | `#D1FAE5` | Detalles de apoyo              |

## Rutas

| Ruta      | Página                  | Propósito                                               |
| --------- | ----------------------- | ------------------------------------------------------- |
| `/`       | PortfolioPage           | Portafolio comercial — servicios, proceso, contacto     |
| `/perfil` | ProfessionalProfilePage | Perfil profesional — stack, proyectos, forma de trabajo |
| `*`       | NotFoundPage            | 404                                                     |

## Instalación local

```bash
git clone https://github.com/jcdevsolutions/jc-dev-solutions-web.git
cd jc-dev-solutions-web
npm install
npm run dev
```

Abre http://localhost:5173 en el navegador.

## Scripts disponibles

| Comando                | Descripción                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Servidor de desarrollo                  |
| `npm run build`        | Build de producción (TypeScript + Vite) |
| `npm run preview`      | Preview del build local                 |
| `npm run typecheck`    | Verificación de tipos                   |
| `npm run test`         | Tests en modo watch                     |
| `npm run test:run`     | Tests single run                        |
| `npm run format`       | Formatear código                        |
| `npm run format:check` | Verificar formato                       |
| `npm run audit:prod`   | Auditoría de dependencias de producción |

## Estructura del proyecto

```
src/
  assets/logos/         Logo SVG de la marca
  components/
    layout/             Navbar, Footer, PageShell
    sections/           Hero, Services, Problems, Process, Contact, etc.
    ui/                 Componentes reutilizables (pendiente)
  data/                 Datos centralizados (brand, services, projects, stack, etc.)
  hooks/                Hooks custom (usePageMeta)
  pages/                Componentes de página
  routes/               AppRouter
  styles/               globals.css (Tailwind + tokens)
  App.tsx               Componente raíz
  main.tsx              Entry point
```

## Despliegue

### Cloudflare Pages (recomendado)

1. Conecta el repositorio en [Cloudflare Pages](https://pages.cloudflare.com).
2. Configura:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Node version:** 20+
3. Despliega.

Para SPA routing, crea `public/_redirects`:

```
/*  /index.html  200
```

### GitHub Pages (alternativa)

Usa GitHub Actions con Vite. Configura `base` en `vite.config.ts` si se publica en subruta.

## Checklist de calidad

Antes de cada deploy o merge:

- [ ] `npm run typecheck` pasa
- [ ] `npm run build` pasa
- [ ] `npm run test:run` pasa (o justificado si no hay tests)
- [ ] `npm run format:check` pasa
- [ ] `npm run audit:prod` sin vulnerabilidades críticas
- [ ] No hay secretos en el código
- [ ] No hay contenido inventado (clientes, métricas, testimonios)
- [ ] Las rutas `/` y `/perfil` funcionan
- [ ] Responsive verificado en 360px, 768px, 1024px+

## Estado del proyecto

| Fase                         | Estado     |
| ---------------------------- | ---------- |
| Setup técnico                | Completado |
| Sistema visual               | Completado |
| Página comercial `/`         | Completado |
| Página profesional `/perfil` | Completado |
| Responsive                   | Completado |
| Accesibilidad básica         | Completado |
| SEO inicial                  | Completado |
| Testing                      | Pendiente  |
| Deploy producción            | Pendiente  |

---

Desarrollado por **JC-DEV Solutions** · [jcdevsolutions.com](https://jcdevsolutions.com)
