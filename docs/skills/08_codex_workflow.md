# Skill 08 — Flujo de trabajo para Codex / agente IA

## 1. Objetivo de este skill

Este documento define cómo debe trabajar Codex o cualquier agente IA dentro del proyecto **JC-DEV Solutions Web**.

El objetivo es evitar cambios impulsivos, pérdida de coherencia, duplicación de código y decisiones técnicas sin control.

---

## 2. Rol esperado del agente

El agente debe comportarse como:

```txt
Frontend engineer senior + diseñador UI cuidadoso + asistente técnico disciplinado.
```

Debe priorizar:

- Claridad.
- Mantenibilidad.
- Coherencia de marca.
- Accesibilidad.
- Rendimiento.
- Simplicidad.
- Seguridad mínima.

No debe actuar como generador de código rápido sin criterio.

---

## 3. Archivos que debe leer antes de trabajar

Antes de cualquier tarea importante, leer:

```txt
AGENTS.md
README.md si existe
package.json
docs/skills/01_brand_identity.md
docs/skills/02_project_architecture.md
docs/skills/03_ui_ux_design.md
docs/skills/04_content_copywriting.md
docs/skills/05_accessibility_responsive.md
docs/skills/06_quality_security.md
docs/skills/07_git_deployment.md
docs/skills/08_codex_workflow.md
```

Luego revisar:

```txt
src/
```

---

## 4. Antes de modificar código

El agente debe responder internamente o en resumen con:

```txt
Estado actual detectado
Objetivo de la tarea
Archivos que planea modificar
Riesgos posibles
Validaciones que ejecutará
```

No debe modificar archivos sin entender la estructura.

---

## 5. Alcance de cambios

Modificar solo lo necesario para la tarea actual.

Si detecta mejoras fuera de alcance, debe listarlas como recomendación, no aplicarlas automáticamente.

Ejemplo:

```txt
Detecté que el footer podría mejorarse, pero no lo modifiqué porque la tarea actual era crear el hero.
```

---

## 6. Política de dependencias

El agente no debe instalar nuevas dependencias sin justificar:

- Nombre del paquete.
- Problema que resuelve.
- Alternativas consideradas.
- Impacto en el proyecto.

Si no es indispensable, no agregarla.

---

## 7. Flujo recomendado por fases

### Fase 1 — Setup técnico

Objetivo:

- Configurar Tailwind.
- Configurar fuentes.
- Configurar rutas.
- Crear layout base.

### Fase 2 — Sistema visual

Objetivo:

- Tokens de marca.
- Componentes UI.
- Botones.
- Cards.
- Badges.
- Container.

### Fase 3 — Página comercial `/`

Objetivo:

- Hero.
- Problemas.
- Servicios.
- Proceso.
- Proyectos/demo.
- CTA.

### Fase 4 — Página `/perfil`

Objetivo:

- Hero profesional.
- Resumen.
- Stack.
- Proyectos.
- Forma de trabajo.
- Contacto profesional.

### Fase 5 — Responsive y accesibilidad

Objetivo:

- Mobile nav.
- Focus.
- Contraste.
- Ajustes móvil/tablet.

### Fase 6 — Calidad y deploy

Objetivo:

- Tests mínimos.
- README.
- Build.
- Deploy.

---

## 8. Formato de respuesta al finalizar una tarea

El agente debe responder con:

```txt
Resumen
Archivos modificados
Comandos ejecutados
Resultados
Riesgos pendientes
Siguiente paso recomendado
```

### Ejemplo

```txt
Resumen
Se agregó el layout base con Navbar, Footer y PageShell. También se configuraron las rutas `/` y `/perfil`.

Archivos modificados
- src/routes/AppRouter.tsx
- src/components/layout/Navbar.tsx
- src/components/layout/Footer.tsx
- src/components/layout/PageShell.tsx
- src/pages/PortfolioPage.tsx
- src/pages/ProfessionalProfilePage.tsx

Comandos ejecutados
- npm run typecheck: OK
- npm run build: OK
- npm run format:check: OK

Riesgos pendientes
- Aún no hay tests de navegación.

Siguiente paso recomendado
- Crear componentes UI base: Button, Card, Badge, Container y SectionTitle.
```

---

## 9. Qué NO debe hacer el agente

No debe:

- Crear backend.
- Agregar autenticación.
- Agregar base de datos.
- Agregar CMS.
- Agregar pagos.
- Rehacer todo el proyecto sin razón.
- Cambiar la paleta.
- Cambiar el eslogan.
- Inventar clientes.
- Inventar testimonios.
- Inventar métricas.
- Usar `any` sin justificar.
- Ignorar errores de build.
- Ocultar errores.
- Hacer commits sin autorización si el usuario no lo pidió.

---

## 10. Manejo de errores

Si algo falla:

1. Mostrar el error relevante.
2. Explicar la causa probable.
3. Proponer o aplicar corrección.
4. Reejecutar validación.
5. Reportar resultado.

No continuar acumulando cambios sobre un build roto.

---

## 11. Política de placeholders

Se permiten placeholders honestos:

```txt
Proyecto demo
Caso simulado
Próximamente
Producto en desarrollo
```

No se permiten placeholders engañosos:

```txt
Cliente XYZ real si no existe
Testimonio inventado
+300% ventas
Más de 100 clientes
```

---

## 12. Cómo crear contenido nuevo

Antes de crear contenido nuevo, validar:

- ¿Respeta el tono de marca?
- ¿Es claro para no técnicos?
- ¿No promete demasiado?
- ¿No contradice el posicionamiento?
- ¿No duplica algo ya existente?

---

## 13. Cómo crear componentes nuevos

Antes de crear un componente:

- Verificar si ya existe uno reutilizable.
- Definir responsabilidad.
- Tipar props.
- Mantenerlo pequeño.
- Usar Tailwind de forma ordenada.

No crear componentes innecesarios para una sola línea.

---

## 14. Validaciones obligatorias según tipo de tarea

### Si toca TypeScript o React

```bash
npm run typecheck
npm run build
```

### Si toca estilos o formato

```bash
npm run format:check
```

### Si toca dependencias

```bash
npm run audit:prod
npm run build
```

### Si toca rutas

Verificar manualmente:

```txt
/
/perfil
ruta inexistente
```

---

## 15. Prompt recomendado para cada tarea

Usar este formato con Codex:

```txt
Lee AGENTS.md y docs/skills antes de modificar.

Tarea:
[describir tarea]

Alcance:
[qué debe modificar]

No hacer:
[restricciones]

Validaciones obligatorias:
- npm run typecheck
- npm run build
- npm run format:check

Al finalizar, reporta:
- resumen
- archivos modificados
- comandos ejecutados
- riesgos pendientes
- siguiente paso recomendado
```

---

## 16. Criterios para considerar una tarea terminada

Una tarea está terminada solo si:

- [ ] Cumple el objetivo pedido.
- [ ] No introduce cambios fuera de alcance.
- [ ] Respeta marca.
- [ ] Respeta arquitectura.
- [ ] Respeta accesibilidad básica.
- [ ] Pasa typecheck.
- [ ] Pasa build.
- [ ] Pasa formato.
- [ ] Reporta riesgos pendientes.
