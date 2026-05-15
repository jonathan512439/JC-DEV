# Skill 07 — Git, GitHub y despliegue gratuito

## 1. Objetivo de este skill

Este documento define cómo manejar Git, GitHub y despliegue para el proyecto **JC-DEV Solutions Web**.

El objetivo es mantener un historial limpio, evitar commits desordenados y preparar el proyecto para despliegue gratuito.

---

## 2. Repositorio

Nombre recomendado:

```txt
jc-dev-solutions-web
```

Debe contener:

- Código fuente.
- Documentación.
- Skills del agente.
- README profesional.
- Configuración de despliegue si aplica.

No debe contener:

- `node_modules`.
- Archivos `.env` reales.
- Builds locales innecesarios si no se requieren.
- Imágenes pesadas sin optimizar.

---

## 3. Ramas

Para primera etapa se puede trabajar directo en `main` si los commits son pequeños y claros.

Estructura recomendada al crecer:

```txt
main       versión estable
develop    integración opcional
feature/*  nuevas características
fix/*      correcciones
```

Ejemplos:

```txt
feature/brand-theme
feature/portfolio-page
feature/profile-page
fix/mobile-navbar
```

---

## 4. Convención de commits

Usar Conventional Commits.

Tipos:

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

### Ejemplos correctos

```txt
chore: initialize vite react project
feat: add brand theme tokens
feat: add portfolio page hero
feat: add professional profile page
fix: improve navbar mobile contrast
docs: add cloudflare pages deployment guide
```

### Ejemplos débiles

```txt
cambios
update
web lista
fix cosas
nuevo diseño
```

---

## 5. Política de commits

Antes de hacer commit:

```bash
npm run typecheck
npm run build
npm run format:check
```

Idealmente también:

```bash
npm run test:run
npm run audit:prod
```

No hacer commit si:

- El build falla.
- Hay errores TypeScript.
- El formato está roto.
- Hay secretos.
- Se modificaron archivos fuera del alcance.

---

## 6. README esperado

El `README.md` debe incluir:

```txt
Nombre del proyecto
Descripción
Stack técnico
Identidad de marca
Rutas principales
Instalación local
Scripts disponibles
Estructura del proyecto
Despliegue
Estado del proyecto
```

### Ejemplo de descripción

```txt
Sitio web oficial de JC-DEV Solutions, marca enfocada en soluciones web, SaaS y automatizaciones para negocios cotidianos.
```

---

## 7. Scripts importantes

El proyecto debe tener scripts como:

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "typecheck": "tsc --noEmit",
  "test": "vitest",
  "test:run": "vitest run",
  "format": "prettier . --write",
  "format:check": "prettier . --check",
  "audit:prod": "npm audit --omit=dev"
}
```

Ajustar según configuración real.

---

## 8. Despliegue principal: Cloudflare Pages

### Configuración esperada

```txt
Framework preset: Vite
Build command: npm run build
Output directory: dist
```

### Flujo

1. Subir repo a GitHub.
2. Entrar a Cloudflare Pages.
3. Conectar repositorio.
4. Configurar build.
5. Deploy.
6. Revisar URL generada.

### Ventajas

- Costo 0 para primera etapa.
- Deploy automático con push.
- Buen rendimiento para sitios estáticos.
- Subdominio gratuito `.pages.dev`.

---

## 9. Alternativa: GitHub Pages

GitHub Pages es válido si se quiere mantener todo en GitHub.

Para Vite normalmente se requiere workflow de GitHub Actions porque hay que construir `dist`.

Configurar solo si se elige como despliegue final o backup.

---

## 10. Checklist pre-deploy

Antes de desplegar:

- [ ] `npm run typecheck` OK.
- [ ] `npm run build` OK.
- [ ] `npm run test:run` OK o justificado.
- [ ] `npm run audit:prod` OK.
- [ ] `/` funciona.
- [ ] `/perfil` funciona.
- [ ] Assets cargan correctamente.
- [ ] No hay errores en consola.
- [ ] Responsive revisado.
- [ ] Links principales funcionan.
- [ ] Metadata básica configurada.

---

## 11. Checklist post-deploy

Después de desplegar:

- [ ] Abrir URL en desktop.
- [ ] Abrir URL en móvil.
- [ ] Probar navegación.
- [ ] Probar recarga en `/perfil`.
- [ ] Revisar favicon.
- [ ] Revisar Open Graph si aplica.
- [ ] Revisar que no haya rutas rotas.
- [ ] Guardar URL en README.

---

## 12. Manejo de issues

Usar issues o checklist para tareas:

```txt
Setup técnico
Tema visual
Página principal
Página de perfil
Responsive
SEO básico
Deploy
```

Cada issue debe tener:

- Objetivo.
- Alcance.
- Criterios de aceptación.

---

## 13. Criterios de aceptación para despliegue inicial

La primera versión publicada debe tener:

- [ ] Página principal completa.
- [ ] Página `/perfil` completa.
- [ ] Navbar y footer.
- [ ] CTA de contacto.
- [ ] Estilo coherente con la marca.
- [ ] Responsive funcional.
- [ ] Build limpio.
- [ ] README actualizado.
- [ ] Deploy en URL gratuita.
