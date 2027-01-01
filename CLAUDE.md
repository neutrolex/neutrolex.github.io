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
| `cyan` | `#3AD8FF` | Páginas web, foco de teclado |
| `violet` | `#7B5CFF` | Sistemas web (en texto: `#9D86FF`) |
| `magenta` | `#FF3FA4` | Apps móviles (en texto: `#FF5CB3`) |
| `silver` | `#E4E8F0` | Texto y botones claros |

Cada servicio usa siempre su color (`color` en `content.js`): cian = páginas, violeta = sistemas, magenta = apps.
Verde = escribir por WhatsApp. Botón claro = ver o navegar.

**Que no parezca hecha con IA** (el dueño lo pidió varias veces). El 3D del inicio es lo único llamativo; el resto es sobrio.
No usar: degradados en botones o textos, brillos, grano, luz que sigue al cursor, palabras gigantes de fondo, cintas que
se deslizan, tarjetas redondeadas iguales ni títulos que aparecen al bajar. Los ejemplos son negocios ficticios con su propio
estilo (pastelería, bodega, barbería), no maquetas con los colores de la marca.

## Estructura de la página
1. **Inicio**: nombre, qué hago y "desde S/…" sobre un vuelo 3D corto (`NeonFlight.jsx`, emblema en `CrystalEmblem.jsx`, medidas en
   `src/lib/emblem.js`). Al bajar se llega a "¿Qué necesita tu negocio?". Sin WebGL se usa la red en Canvas 2D
   (`NetworkCanvas.jsx`, probar con `?sin3d`).
2. **Servicios y precios** (`Services.jsx`): por servicio, qué es, a quién le sirve, los 3 precios a la vista y un ejemplo que pasa de
   boceto a terminado al bajar (`SketchReveal.jsx`). Los planes se abren en una **ventana** (`ServiceModal.jsx`) sin cambiar la URL;
   el botón "atrás" del celular la cierra.
3. **Por qué no todo cuesta igual** (`WhyPrice.jsx`): qué hay que construir en cada servicio y cuánto tiempo lleva cada plan.
4. **Cómo trabajamos y cuándo pagas**, 5. **Por qué cobro menos que una agencia** (sobre mí), 6. **Preguntas frecuentes**,
7. **Contacto** (formulario que abre WhatsApp).

Los ejemplos dibujados están en `Previews.jsx` + `previews.css`; `level` 1, 2 o 3 es el plan y muestra lo que se agrega.

Tipografía: **Unbounded** (títulos, 600–700) + **Instrument Sans** (texto), desde Google Fonts.

## Contenido y precios
- Todos los textos, planes y precios viven en **`src/data/content.js`**.
  Para cambiar precios o textos, editar solo ese archivo.
  Los precios "desde" también están escritos en `index.html` (descripción y datos para Google): actualizarlos a la vez.
- Cada plan lleva `why` (por qué cuesta eso) y `days` (días de trabajo, dibuja las barras). Del 2.º plan en adelante,
  `features` lista solo lo que se agrega al anterior.
- No afirmar nada que no sea cierto: todavía no hay clientes, así que no poner testimonios, cifras ni "el más pedido".
- El dueño es egresado reciente y se apoya en IA. La página dice lo primero; lo segundo no se publica salvo que él lo pida.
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
