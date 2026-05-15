# Skill 06 — Calidad, testing y seguridad mínima

## 1. Objetivo de este skill

Este documento define las reglas de calidad, testing y seguridad para el proyecto **JC-DEV Solutions Web**.

Aunque el proyecto inicial sea frontend estático, debe mantener prácticas profesionales desde el inicio.

---

## 2. Principio general

Toda tarea debe terminar en un estado verificable.

No basta con que “se vea bien”. Debe:

- Compilar.
- Pasar typecheck.
- Mantener formato.
- No introducir vulnerabilidades conocidas de producción.
- No romper rutas.
- No agregar deuda innecesaria.

---

## 3. Comandos obligatorios

Antes de cerrar una tarea importante, ejecutar:

```bash
npm run typecheck
npm run build
npm run test:run
npm run format:check
npm run audit:prod
```

Si `test:run` aún no aplica porque no hay tests configurados, el agente debe indicarlo y crear al menos una configuración mínima cuando corresponda.

---

## 4. TypeScript

### Reglas

- No usar `any` salvo justificación.
- Tipar props de componentes.
- Tipar datos exportados.
- Evitar objetos ambiguos.
- Evitar `as unknown as` salvo caso excepcional.

### Ejemplo correcto

```ts
export type Service = {
  title: string;
  description: string;
  icon: string;
  href?: string;
};
```

### Ejemplo incorrecto

```ts
const services: any[] = [...];
```

---

## 5. React

### Reglas

- Componentes pequeños.
- Props explícitas.
- Sin lógica innecesaria.
- Sin duplicación de contenido.
- No poner toda la página en un solo archivo gigante.
- Usar composición.

### Evitar

- `useEffect` innecesario.
- Estado global innecesario.
- Props demasiado profundas.
- Lógica de negocio en componentes UI simples.

---

## 6. Testing

### Qué testear en primera etapa

No es necesario testear cada clase CSS.

Sí conviene testear:

- Que las páginas rendericen.
- Que existan textos principales.
- Que el navbar tenga links importantes.
- Que componentes críticos acepten props.

### Tests mínimos sugeridos

```txt
App renders without crashing
Portfolio page shows brand slogan
Profile page shows professional headline
Navbar contains main navigation links
```

### Herramientas

Usar:

- Vitest.
- Testing Library.
- jest-dom.

---

## 7. Linting y formato

Usar:

- ESLint.
- Prettier.
- prettier-plugin-tailwindcss.

### Regla

No hacer commits con formato inconsistente.

Ejecutar:

```bash
npm run format
npm run format:check
```

---

## 8. Seguridad de dependencias

Antes de agregar una dependencia:

1. Verificar que sea necesaria.
2. Preferir soluciones nativas.
3. Revisar mantenimiento.
4. Evaluar peso.
5. Evitar paquetes abandonados.

Ejecutar:

```bash
npm audit --omit=dev
```

No ignorar vulnerabilidades de producción.

---

## 9. Manejo de secretos

Nunca commitear:

```txt
.env
.env.local
API keys privadas
Tokens
Credenciales
Webhooks privados
```

Si se necesita documentar variables:

```txt
.env.example
```

Ejemplo:

```env
VITE_CONTACT_EMAIL=contacto@example.com
```

Nunca incluir valores reales sensibles.

---

## 10. Formularios y datos

Primera versión:

- Preferir `mailto`.
- Preferir link de WhatsApp.
- Preferir enlaces sociales.

No hacer:

```txt
Mostrar “mensaje enviado correctamente” si no existe envío real.
```

Si se implementa un formulario real, debe estar conectado a:

- Form provider.
- n8n webhook.
- Cloudflare Worker.
- Backend real.

---

## 11. Seguridad visual y de contenido

No inventar:

- Clientes.
- Métricas.
- Testimonios.
- Resultados.
- Certificaciones.

Si algo es demo, marcarlo como demo.

Si algo está en desarrollo, marcarlo como en desarrollo.

---

## 12. Performance

### Evitar

- Imágenes sin optimizar.
- Librerías pesadas.
- Animaciones continuas.
- Videos de fondo.
- Importar íconos completos si solo se usan algunos.

### Preferir

- SVG.
- Lucide icons individuales.
- CSS gradients.
- Lazy loading en imágenes no críticas.

---

## 13. Checklist antes de cerrar una tarea

- [ ] `npm run typecheck` pasa.
- [ ] `npm run build` pasa.
- [ ] `npm run test:run` pasa o se justifica si no aplica.
- [ ] `npm run format:check` pasa.
- [ ] `npm run audit:prod` no reporta vulnerabilidades críticas de producción.
- [ ] No hay secretos.
- [ ] No se agregaron dependencias innecesarias.
- [ ] No hay contenido inventado.
- [ ] No hay errores visibles en consola.
- [ ] Las rutas principales funcionan.

---

## 14. Cómo reportar resultados

Al finalizar una tarea, el agente debe responder con:

```txt
Resumen
Archivos modificados
Comandos ejecutados
Resultados
Riesgos pendientes
Siguiente paso recomendado
```

Ejemplo:

```txt
Resumen
Se configuró Tailwind, fuentes locales y rutas iniciales.

Archivos modificados
- src/main.tsx
- src/App.tsx
- src/routes/AppRouter.tsx
- src/styles/globals.css

Comandos ejecutados
- npm run typecheck: OK
- npm run build: OK
- npm run format:check: OK

Riesgos pendientes
- Aún no hay tests de navegación.

Siguiente paso recomendado
- Crear layout principal y hero de la página comercial.
```
