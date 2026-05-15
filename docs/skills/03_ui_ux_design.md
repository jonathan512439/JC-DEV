# Skill 03 — Diseño UI/UX

## 1. Objetivo de este skill

Este documento define cómo debe diseñarse la interfaz del sitio web de **JC-DEV Solutions**.

El objetivo es mantener una experiencia visual coherente, profesional, moderna y orientada a conversión.

---

## 2. Principio de diseño principal

La interfaz debe comunicar:

> Tecnología elegante, útil y confiable para negocios reales.

No debe ser solo visualmente atractiva. Debe ayudar al usuario a entender:

1. Qué hace JC-DEV Solutions.
2. Qué problemas resuelve.
3. Qué servicios ofrece.
4. Por qué confiar.
5. Cómo contactar.

---

## 3. Dirección visual

Usar una estética:

- Dark tech.
- Minimalista.
- Elegante.
- Profesional.
- Limpia.
- Con detalles esmeralda.
- Con tarjetas claras y jerarquía fuerte.

Evitar:

- Exceso de neón.
- Fondos caóticos.
- Demasiadas líneas futuristas.
- Sobrecarga de íconos.
- Animaciones agresivas.
- Secciones con bajo contraste.
- Apariencia gamer.

---

## 4. Layout general

### Contenedor

Usar contenedores consistentes.

Recomendado:

```txt
max-width: 1120px a 1280px
padding horizontal móvil: 1rem a 1.25rem
padding horizontal desktop: 2rem
```

### Espaciado vertical

Secciones principales:

```txt
py-16 en móvil
py-20 o py-24 en desktop
```

Hero:

```txt
min-h entre 80vh y 100vh según diseño
```

### Grid

Usar grid responsive:

```txt
1 columna en móvil
2 columnas en tablet
3 columnas en desktop cuando aplique
```

No forzar 3 columnas si el contenido se vuelve ilegible.

---

## 5. Jerarquía visual

### Hero

Debe tener:

- Logo o marca visible.
- Título grande.
- Palabra clave destacada en Emerald.
- Subtítulo claro.
- Dos CTAs máximo.
- Elemento visual de apoyo, si no distrae.

Texto principal recomendado:

```txt
Tecnología elegante para negocios que quieren avanzar.
```

Subtexto recomendado:

```txt
Desarrollo soluciones web, SaaS y automatizaciones para ayudar a negocios cotidianos a vender mejor, ordenar procesos y ahorrar tiempo.
```

CTAs:

```txt
Ver soluciones
Hablemos de tu proyecto
```

---

## 6. Navbar

Debe ser:

- Fijo o sticky si no distrae.
- Limpio.
- Con logo.
- Con navegación clara.
- Con CTA final.
- Responsive.

Links recomendados:

```txt
Inicio
Servicios
Casos
Perfil
Contacto
```

### Desktop

- Logo izquierda.
- Links centro o derecha.
- CTA derecha.

### Mobile

- Logo izquierda.
- Botón menú derecha.
- Panel desplegable limpio.
- Links grandes y fáciles de tocar.
- Cerrar menú al navegar.

---

## 7. Botones

### Botón primario

Uso:

- CTA principal.
- Contacto.
- Ver servicios.

Estilo:

- Fondo Emerald `#10B981`.
- Texto Graphite o blanco según contraste.
- Border radius amplio.
- Hover con brillo moderado o cambio de tono.

### Botón secundario

Uso:

- Ver perfil.
- Ver proyectos.
- Descargar CV.

Estilo:

- Fondo transparente.
- Borde Medium Gray o Emerald.
- Texto Smoke White.
- Hover con fondo sutil.

### Botón ghost

Uso:

- Links secundarios.
- Navbar.

---

## 8. Cards

Las cards deben tener:

- Fondo Graphite ligeramente más claro u oscuro.
- Borde sutil.
- Hover suave.
- Ícono lineal.
- Título claro.
- Descripción breve.

Ejemplo visual:

```txt
bg-white/5
border-white/10
hover:border-emerald/40
rounded-2xl
p-6
```

Evitar cards con sombras demasiado brillantes o bordes verdes en todas partes.

---

## 9. Secciones de la página `/`

### 9.1 Hero

Objetivo:

Captar atención y explicar valor.

Debe responder:

- Qué haces.
- Para quién.
- Qué beneficio entregas.

### 9.2 Problemas que resolvemos

Mostrar problemas como:

- Procesos manuales.
- Desorden en pedidos.
- Falta de seguimiento.
- Tareas repetitivas.
- Dependencia de WhatsApp o Excel.
- Falta de reportes.

### 9.3 Servicios

Servicios iniciales:

- Soluciones web.
- SaaS.
- Automatización.
- Sistemas internos.
- Landing pages.
- Digitalización de procesos.

### 9.4 Proceso de trabajo

Pasos:

1. Diagnóstico.
2. Propuesta.
3. Diseño.
4. Desarrollo.
5. Pruebas.
6. Entrega.
7. Soporte.

### 9.5 Proyectos / Casos

Mostrar:

- Demos.
- Productos propios.
- Casos simulados.
- Proyectos en desarrollo.

No inventar clientes.

### 9.6 CTA final

Debe ser directo:

```txt
¿Tu negocio sigue trabajando de forma manual?
Hablemos de una solución simple, moderna y adaptada a tu realidad.
```

---

## 10. Secciones de `/perfil`

### 10.1 Hero profesional

Texto recomendado:

```txt
Desarrollador web enfocado en crear soluciones digitales útiles para negocios reales.
```

### 10.2 Resumen profesional

Debe explicar:

- Qué haces.
- Qué estás construyendo.
- Qué tecnologías manejas.
- Qué tipo de problemas te interesa resolver.

### 10.3 Stack técnico

Agrupar por:

- Frontend.
- Backend.
- Bases de datos.
- Automatización.
- Deploy.
- Herramientas.

### 10.4 Proyectos destacados

Usar cards con:

- Nombre.
- Tipo.
- Descripción.
- Tecnologías.
- Estado.
- Link si existe.

### 10.5 Forma de trabajo

Mostrar principios:

- Claridad.
- Pensamiento crítico.
- Código mantenible.
- Documentación.
- Seguridad básica.
- Escalabilidad progresiva.

---

## 11. Elementos visuales permitidos

Se permiten:

- Gradientes oscuros.
- Líneas finas.
- Grillas sutiles.
- Dots sutiles.
- Cards estilo glass moderado.
- Mockups de dashboard.
- Íconos lineales.
- Badges técnicos.

Evitar:

- Fondos de código ilegible en exceso.
- Partículas animadas pesadas.
- 3D innecesario.
- Ilustraciones infantiles.
- Fotos genéricas de oficina.

---

## 12. Animación y microinteracciones

Usar Motion para:

- Fade in de hero.
- Aparición de cards.
- Hover lift muy suave.
- Transición de menú móvil.

Duraciones recomendadas:

```txt
0.18s a 0.4s
```

No usar animaciones largas.

No animar grandes bloques de texto de forma molesta.

---

## 13. Responsive design

Diseñar primero para móvil.

Breakpoints mínimos a revisar:

```txt
360px
768px
1024px
1280px
```

### Móvil

- Hero legible.
- Botones apilados.
- Cards en una columna.
- Navbar usable.
- Footer ordenado.

### Desktop

- Aprovechar grid.
- Mantener aire.
- No agrandar demasiado textos secundarios.

---

## 14. Estados UI

Todo elemento interactivo debe tener:

- Estado normal.
- Hover.
- Focus visible.
- Active si aplica.
- Disabled si aplica.

---

## 15. Checklist UI/UX

Antes de aprobar una sección:

- [ ] El objetivo de la sección es claro.
- [ ] La jerarquía visual guía la lectura.
- [ ] Los CTAs se entienden.
- [ ] La paleta está bien usada.
- [ ] Hay suficiente contraste.
- [ ] El diseño funciona en móvil.
- [ ] No hay animaciones distractoras.
- [ ] La sección no parece genérica.
- [ ] La marca se siente coherente.
