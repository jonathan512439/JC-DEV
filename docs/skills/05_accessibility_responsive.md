# Skill 05 — Accesibilidad y diseño responsive

## 1. Objetivo de este skill

Este documento define las reglas mínimas de accesibilidad y responsive design para el sitio web de **JC-DEV Solutions**.

La web debe ser usable en móvil, tablet y escritorio. También debe ser navegable con teclado y legible para usuarios con distintas condiciones visuales o de interacción.

---

## 2. Principio general

La accesibilidad no es un extra visual. Es parte de la calidad profesional del proyecto.

Una web profesional debe:

- Cargar bien.
- Leerse bien.
- Navegarse bien.
- Funcionar con teclado.
- Tener buena jerarquía semántica.
- Mantener contraste adecuado.

---

## 3. HTML semántico

Usar elementos adecuados:

```txt
header
nav
main
section
article
aside
footer
button
a
ul
li
```

No usar `div` para todo.

### Ejemplo correcto

```tsx
<header>
  <nav aria-label="Navegación principal">
    ...
  </nav>
</header>

<main>
  <section aria-labelledby="servicios-title">
    <h2 id="servicios-title">Servicios</h2>
  </section>
</main>
```

---

## 4. Jerarquía de headings

Cada página debe tener un solo `h1`.

Ejemplo `/`:

```txt
h1: Tecnología elegante para negocios que quieren avanzar.
h2: Problemas que resolvemos
h2: Servicios
h2: Proceso de trabajo
h2: Casos / proyectos
h2: Contacto
```

Ejemplo `/perfil`:

```txt
h1: Desarrollador web enfocado en crear soluciones digitales útiles para negocios reales.
h2: Resumen profesional
h2: Stack técnico
h2: Proyectos destacados
h2: Forma de trabajo
h2: Contacto profesional
```

No saltar de `h1` a `h4` por razones visuales.

Si se necesita tamaño visual diferente, usar clases CSS, no cambiar la semántica.

---

## 5. Links y botones

### Usar `a` cuando navega

Ejemplo:

```tsx
<a href="/perfil">Ver perfil profesional</a>
```

### Usar `button` cuando ejecuta acción

Ejemplo:

```tsx
<button type="button" onClick={openMenu}>Abrir menú</button>
```

No usar `div` con `onClick` para botones.

---

## 6. Focus visible

Todo elemento interactivo debe mostrar estado de focus.

Ejemplo Tailwind:

```txt
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-emerald-500
focus-visible:ring-offset-2
focus-visible:ring-offset-gray-950
```

No eliminar outlines sin reemplazo visible.

---

## 7. Menú móvil accesible

El menú móvil debe:

- Tener botón con `aria-label`.
- Indicar estado con `aria-expanded`.
- Cerrar al hacer click en un link.
- Ser usable con teclado.
- No ocultar contenido permanentemente.

Ejemplo:

```tsx
<button
  type="button"
  aria-label="Abrir menú de navegación"
  aria-expanded={isOpen}
  onClick={() => setIsOpen((value) => !value)}
>
  ...
</button>
```

---

## 8. Imágenes y alt text

### Imagen informativa

Debe tener `alt` útil.

```tsx
<img src={dashboard} alt="Dashboard web para seguimiento de pedidos y ventas" />
```

### Imagen decorativa

Debe tener `alt=""`.

```tsx
<img src={pattern} alt="" aria-hidden="true" />
```

No usar alt genérico como:

```txt
imagen
foto
logo bonito
```

---

## 9. Contraste de color

La paleta oficial debe usarse con contraste suficiente.

### Combinaciones recomendadas

| Fondo | Texto recomendado |
|---|---|
| `#111827` | `#F9FAFB` |
| `#111827` | `#D1FAE5` para acentos cortos |
| `#F9FAFB` | `#111827` |
| `#D1FAE5` | `#111827` |

### Evitar

- Texto Emerald pequeño sobre Soft Green.
- Texto Medium Gray sobre Graphite si es muy pequeño.
- Texto blanco sobre fondos verdes muy claros.

---

## 10. Diseño responsive

Revisar como mínimo:

```txt
360px móvil pequeño
390px móvil estándar
768px tablet
1024px laptop
1280px desktop
1440px desktop amplio
```

### Mobile first

Diseñar primero para móvil.

En móvil:

- Una columna.
- Botones grandes.
- Texto no demasiado pequeño.
- Menú claro.
- Cards apiladas.
- Menos elementos decorativos.

### Tablet

- Dos columnas cuando el contenido lo permita.
- Mantener buena separación.

### Desktop

- Grids de 2 o 3 columnas.
- Mayor espacio vertical.
- Elementos visuales de apoyo.

---

## 11. Tamaños mínimos recomendados

### Texto

```txt
Body móvil: 16px mínimo
Texto secundario: 14px mínimo
Botones: 14px a 16px
```

### Botones táctiles

Altura mínima:

```txt
44px
```

### Espaciado táctil

Separar enlaces y botones para evitar taps accidentales.

---

## 12. Performance visual

Evitar:

- Videos de fondo.
- Imágenes pesadas.
- Animaciones continuas.
- Gradientes múltiples innecesarios.
- Librerías visuales grandes.

Preferir:

- CSS gradients.
- SVG.
- Íconos lucide.
- Imágenes optimizadas.

---

## 13. Formularios

Si se agrega formulario:

- Cada input debe tener label.
- No depender solo del placeholder.
- Mostrar errores claros.
- No simular envío exitoso si no hay backend.

Ejemplo:

```tsx
<label htmlFor="email">Correo electrónico</label>
<input id="email" name="email" type="email" autoComplete="email" />
```

---

## 14. Testing manual mínimo

Antes de cerrar una tarea responsive:

- Probar menú móvil.
- Probar navegación con teclado.
- Probar foco visible.
- Revisar lectura en móvil.
- Revisar que no haya overflow horizontal.
- Revisar contraste visual.

---

## 15. Checklist de accesibilidad y responsive

- [ ] Hay un solo `h1` por página.
- [ ] El HTML es semántico.
- [ ] Navbar tiene `nav` y `aria-label`.
- [ ] Botones son `button`.
- [ ] Links son `a` o `Link`.
- [ ] Focus visible existe.
- [ ] El menú móvil usa `aria-expanded`.
- [ ] No hay texto ilegible por contraste.
- [ ] No hay overflow horizontal en móvil.
- [ ] Las cards se adaptan bien.
- [ ] Las imágenes tienen alt correcto.
- [ ] El sitio se puede navegar con teclado.
