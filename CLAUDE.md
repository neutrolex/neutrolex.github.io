# NEUTRO - LEX · Página de servicios

Página de una sola pantalla (one-page) donde Neutro-Lex ofrece la creación de
**sistemas web, páginas web y apps móviles**. El objetivo es que el visitante vea
los servicios y planes, y escriba por **WhatsApp** o **Gmail**.

- Idioma de la página: **español (Perú)**. Habla en primera persona ("te ayudo a…"):
  el dueño trabaja solo.
- Se publica en **GitHub Pages**: https://neutrolex.github.io
  (repositorio `neutrolex/neutrolex.github.io`, despliegue automático con GitHub Actions).
- El usuario se comunica en español: responde siempre en español.

## Stack
- **React 19 + Vite + JavaScript** (sin TypeScript, sin Next.js).
- **Tailwind CSS v4** con `@tailwindcss/vite` (tokens de color en `src/index.css`, bloque `@theme`).
- **GSAP + ScrollTrigger + @gsap/react** para animaciones; **Lenis** para scroll suave
  (sincronizado con el ticker de GSAP).
- **Three.js + React Three Fiber + Drei + @react-three/postprocessing** para el 3D.
- **lucide-react** para íconos (WhatsApp va como SVG propio: lucide no tiene logos de marcas).
- Sin servidor ni base de datos: contacto con links `wa.me` y `mailto:`.

No agregar librerías nuevas sin preguntar al usuario.

## Qué skill usar según la tarea
Las skills están en `C:\Users\60861\.claude\skills\`. Cargar solo las que toque:

| Tarea | Skills |
|---|---|
| Diseño, colores, tipografía, secciones nuevas, rediseños | `frontend-design` |
| Cualquier animación en un componente React | `gsap-react` (siempre) + `gsap-core` |
| Animaciones con scroll, secciones fijas, parallax | `gsap-scrolltrigger` |
| Secuencias de animaciones encadenadas | `gsap-timeline` |
| Texto letra por letra (SplitText), scroll-to, Flip | `gsap-plugins` |
| Helpers (mapRange, clamp, seguir el mouse) | `gsap-utils` |
| Cualquier cosa 3D | `threejs-react-three-fiber` (siempre) + la del tema ↓ |
| Formas, partículas, instancias | `threejs-geometry` |
| Materiales / texturas / luces | `threejs-materials` / `threejs-textures` / `threejs-lighting` |
| Interacción con mouse o toque en 3D | `threejs-interaction` |
| Animar objetos 3D | `threejs-animation` |
| Shaders y efectos personalizados | `threejs-shaders` |
| Bloom, granulado, desenfoque | `threejs-postprocessing` |
| Cargar o comprimir modelos 3D | `threejs-loaders` / `threejs-asset-pipeline` |
| Algo va lento | `gsap-performance` / `threejs-performance` |

## Identidad visual (del logo `src/assets/logo.jpg`)
Tema **oscuro**, estilo neón.

| Token | Color | Uso |
|---|---|---|
| `ink` | `#05060A` | Fondo |
| `cyan` | `#3AD8FF` | Acento principal |
| `violet` | `#7B5CFF` | Degradados |
| `magenta` | `#FF3FA4` | Acento secundario, botones |
| `silver` | `#D9DEE8` | Títulos |

Motivo gráfico: la **red de nodos conectados** del logo (se usa en el 3D del inicio).

## Estructura de la página
1. **Inicio (hero)**: "NEUTRO - LEX" + garantías cortas sobre un vuelo 3D (`NeonFlight.jsx`): al bajar, la cámara
   atraviesa niebla de neón hacia el emblema (N de cristal, `CrystalEmblem.jsx`; medidas en `src/lib/emblem.js`), el nombre se abre a los costados y se llega a un
   espacio oscuro con la red de nodos. Sin WebGL se usa la red en Canvas 2D (`NetworkCanvas.jsx`, probar con `?sin3d`).
2. **Cinta de rubros** (marquee), 3. **¿Te pasa esto?** (problema → solución),
4. **Así podría verse tu negocio**: maquetas animadas de página, sistema y app (negocio ficticio).
5. **Servicios**: 3 filas (Páginas web, Sistemas web, Apps móviles). Al hacer clic
   se abre un **modal** (sin cambiar la URL) con descripción y **3 planes**; debajo,
   guía "¿Cuál necesito?" y condiciones de pago.
6. **Proceso de trabajo**, 7. **Sobre mí**, 8. **Preguntas frecuentes**,
9. **Contacto** (formulario que abre WhatsApp + botones).

Tipografía: **Unbounded** (títulos, 600–700) + **Instrument Sans** (texto), desde Google Fonts.

## Contenido y precios
- Todos los textos, planes y precios viven en **`src/data/content.js`**.
  Para cambiar precios o textos, editar solo ese archivo.
- Moneda: **soles (S/) por defecto**, con botón para ver en **US$**. El tipo de cambio es
  fijo y está en `content.js` (`EXCHANGE_RATE`).
- Cada plan muestra **"+ mensualidad"**. **No** explicar en la página que la mensualidad
  es por hosting o dominio: el dueño lo explica por chat si preguntan.
- Contacto: WhatsApp `51917605578`, correo `neutro.lex1@gmail.com`. Sin redes sociales por ahora.

## Reglas
- Diseñar primero para **celular**; el 3D debe ser más liviano en móvil.
- Respetar `prefers-reduced-motion` (animaciones mínimas y 3D estático).
- Accesibilidad: foco visible con teclado, modal que se cierra con `Esc`, textos con buen contraste.
- `vite.config.js` usa `base: '/'` (sitio de usuario en GitHub Pages).
- Antes de dar algo por terminado: `npm run build` sin errores.

## Comandos
- `npm run dev` → servidor local
- `npm run build` → versión final en `dist/`
- `npm run preview` → ver la versión final localmente
