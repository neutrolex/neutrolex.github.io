<p align="center">
  <img src="public/logo.jpg" alt="Logo de NEUTRO - LEX" width="220">
</p>

# NEUTRO - LEX

Página de servicios donde ofrezco páginas web, sistemas web y apps móviles para negocios en Perú.

**Ver la página:** https://neutrolex.github.io

## Qué tiene

- Inicio en 3D hecho con código, con una versión más ligera para celular y otra en 2D para navegadores sin WebGL.
- Tres servicios con tres planes cada uno: qué incluyen, cuánto demoran y por qué cuestan eso.
- Ejemplos de negocios ficticios que pasan de boceto a resultado terminado al bajar por la página.
- Precios en soles o en dólares.
- Formulario que arma el mensaje y abre WhatsApp. No hay servidor ni base de datos, y la página no guarda datos de contacto.
- Se puede usar con teclado y respeta la opción de reducir animaciones del sistema.

## Tecnologías

| Para qué | Qué usa |
|---|---|
| Interfaz | React 19 y Vite |
| Estilos | Tailwind CSS 4 |
| Animaciones | GSAP (ScrollTrigger) y Lenis |
| 3D | Three.js con React Three Fiber |
| Íconos | lucide-react |
| Publicación | GitHub Pages con GitHub Actions |

## Cómo ejecutarla

Necesitas [Node.js](https://nodejs.org) 22.12 o más reciente.

```powershell
git clone https://github.com/neutrolex/neutrolex.github.io.git
cd neutrolex.github.io
npm install
npm run dev
```

La terminal muestra la dirección local para abrirla en el navegador.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre la página en tu computadora y se actualiza al guardar |
| `npm run build` | Crea la versión final en `dist/` |
| `npm run preview` | Muestra la versión final antes de publicarla |
| `npm run lint` | Busca errores en el código |

Para probar la versión sin 3D, agrega `?sin3d` al final de la dirección.

## Cómo cambiar precios y textos

Casi todo está en [`src/data/content.js`](src/data/content.js):

| Quiero cambiar | Busca |
|---|---|
| WhatsApp o correo | `CONTACT` |
| Tipo de cambio del dólar | `EXCHANGE_RATE` |
| Servicios, planes y precios | `SERVICES` |
| Pasos del trabajo y formas de pago | `PROCESS` y `PROCESS_NOTE` |
| Texto de "Sobre mí" | `ABOUT` |
| Preguntas frecuentes | `FAQ` |

Cada plan se ve así:

```js
{
  name: 'Básica',
  price: 100,               // en soles
  monthly: 20,              // pago mensual, en soles
  days: 4,                  // días de trabajo: define el largo de la barra de tiempo
  delivery: '3 a 5 días',   // el tiempo que lee el cliente
  why: 'Por qué cuesta eso',
  features: ['Qué incluye'], // desde el segundo plan, solo lo que se agrega al anterior
}
```

Los precios "desde", el WhatsApp y el correo también están escritos en [`index.html`](index.html), para Google y para cuando se comparte el enlace. Si los cambias, hazlo en los dos archivos.

## Estructura

```text
index.html             título, descripción y datos para buscadores
public/                logo, ícono, robots.txt y sitemap.xml
src/
  App.jsx              orden de las secciones
  data/content.js      textos, planes y precios
  components/
    Hero.jsx           inicio
    NeonFlight.jsx     escena 3D del inicio
    CrystalEmblem.jsx  la N del logo en 3D
    NetworkCanvas.jsx  versión 2D cuando no hay WebGL
    Services.jsx       servicios y precios
    ServiceModal.jsx   ventana con los tres planes
    Previews.jsx       ejemplos dibujados de cada servicio
    SketchReveal.jsx   efecto de boceto a terminado
    WhyPrice.jsx       por qué no todo cuesta igual
  hooks/, lib/         scroll suave y datos de la red de partículas
  index.css            colores y estilos generales
  previews.css         estilos de los ejemplos
```

## Publicación

Cada vez que se suben cambios a la rama `main`, [GitHub Actions](.github/workflows/deploy.yml) compila la página y la publica sola.

```powershell
git add .
git commit -m "Qué cambiaste"
git push
```

El avance se ve en la pestaña [Actions](https://github.com/neutrolex/neutrolex.github.io/actions).

## Contacto

- WhatsApp: [+51 917 605 578](https://wa.me/51917605578)
- Correo: [neutro.lex1@gmail.com](mailto:neutro.lex1@gmail.com)
