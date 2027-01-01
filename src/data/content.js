// ─────────────────────────────────────────────────────────────
//  TODO el contenido de la página vive aquí.
//  Para cambiar precios, textos o datos de contacto, edita este archivo.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  whatsapp: '51917605578', // código de país + número, sin "+" ni espacios
  whatsappDisplay: '+51 917 605 578',
  email: 'neutro.lex1@gmail.com',
  greeting: 'Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.',
};

// Soles por cada dólar. Actualízalo cuando cambie el tipo de cambio (revisado: diciembre de 2026).
export const EXCHANGE_RATE = 3.5;

export const BRAND = {
  name: 'NEUTRO - LEX',
  tagline: 'Hago páginas web, sistemas y apps para negocios en Perú.',
};

// Frase que aparece al final del vuelo 3D, justo antes de los servicios
export const HERO_CAPTION = '¿Qué necesita tu negocio?';

/*
  Cada servicio:
    what         qué es, en palabras simples
    forYou       señales de que el cliente lo necesita
    whyPrice     por qué cuesta más o menos que los otros servicios
    notIncluded  lo que no entra en el precio (evita malentendidos)
  Cada plan:
    days         días de trabajo aproximados (dibuja las barras de "Por qué no todo cuesta igual")
    delivery     el mismo tiempo, como lo lee el cliente
    why          por qué cuesta eso
    features     en el 2.º y 3.er plan, solo lo que se AGREGA al plan anterior
*/
export const SERVICES = [
  {
    id: 'paginas',
    title: 'Páginas web',
    color: '#3ad8ff',
    what: 'Un lugar en internet donde tus clientes ven qué vendes, cuánto cuesta y cómo escribirte.',
    forYou: [
      'Respondes las mismas preguntas por WhatsApp todo el día',
      'Solo tienes Facebook o TikTok y quieres verte más serio',
      'Quieres mandar un solo enlace con todo tu catálogo',
    ],
    whyPrice: 'Es lo más económico porque solo muestra información: no guarda datos ni maneja usuarios.',
    notIncluded:
      'No incluye sesión de fotos ni tienda con carrito y pagos en línea (eso ya es un sistema). Tampoco puedo prometerte el primer lugar en Google: nadie puede.',
    plans: [
      {
        name: 'Básica',
        price: 100,
        monthly: 20,
        days: 4,
        delivery: '3 a 5 días',
        why: 'Es la más económica porque parto de un diseño base y lo adapto con tus colores, textos y fotos.',
        features: [
          'Una sola página con tus productos o servicios, precios y horario',
          'Se ve bien en celular y en computadora',
          'Botón que abre tu WhatsApp',
          'Enlaces a tus redes sociales',
          '1 ronda de cambios',
        ],
      },
      {
        name: 'Profesional',
        price: 250,
        monthly: 30,
        days: 8,
        delivery: '1 a 2 semanas',
        recommended: true,
        why: 'Cuesta más porque son varias secciones por diseñar y llenar, y tu página tiene su propia dirección.',
        features: [
          'Hasta 5 secciones con menú: inicio, productos, galería, nosotros y contacto',
          'Tu propia dirección, como tunegocio.com',
          'Formulario de contacto',
          'Mapa para que sepan cómo llegar',
          '2 rondas de cambios',
        ],
      },
      {
        name: 'Premium',
        price: 500,
        monthly: 40,
        days: 15,
        delivery: '3 semanas',
        why: 'Cuesta más porque no uso un diseño base: diseño, programo y pruebo cada parte solo para tu marca.',
        features: [
          'Diseño hecho desde cero, hasta 8 secciones',
          'Inicio animado en 3D, como el de esta página',
          'Preparada para que Google la encuentre',
          'Reporte de cuántas personas la visitan',
          '3 rondas de cambios',
        ],
      },
    ],
  },
  {
    id: 'sistemas',
    title: 'Sistemas web',
    color: '#9d86ff',
    what: 'Un programa que tú y tus trabajadores abren desde el navegador para registrar ventas, inventario o citas.',
    forYou: [
      'Llevas las cuentas en un cuaderno o en Excel',
      'No sabes con certeza cuánto stock te queda',
      'Atienden varias personas y la información se cruza',
    ],
    whyPrice: 'Cuesta más que una página porque guarda tu información, hace cálculos y controla quién puede ver o cambiar cada cosa.',
    notIncluded:
      'No incluye equipos, como impresoras o lectores de código, ni las comisiones que cobran los servicios de pago o de facturación.',
    plans: [
      {
        name: 'Inicial',
        price: 700,
        monthly: 50,
        days: 18,
        delivery: '3 a 4 semanas',
        why: 'Es el más económico porque resuelve una sola tarea de tu negocio.',
        features: [
          '1 módulo a elegir: ventas, inventario, citas o clientes',
          'Entras con usuario y contraseña',
          'Hasta 3 usuarios',
          'Reporte del día y del mes',
        ],
      },
      {
        name: 'Negocio',
        price: 1400,
        monthly: 70,
        days: 28,
        delivery: '5 a 6 semanas',
        recommended: true,
        why: 'Cuesta más porque los módulos trabajan juntos y hay que probar que las cuentas siempre cuadren.',
        features: [
          '3 módulos conectados: si vendes algo, se descuenta del inventario',
          'Permisos distintos para ti y para tus trabajadores',
          'Hasta 10 usuarios',
          'Descarga tus reportes en Excel',
          'Te enseño a usarlo, a ti y a tu equipo',
        ],
      },
      {
        name: 'Avanzado',
        price: 2600,
        monthly: 100,
        days: 50,
        delivery: '2 a 3 meses',
        why: 'Cuesta más porque primero estudio cómo trabajas y luego construyo cada parte a tu manera.',
        features: [
          'Hasta 6 módulos, armados según tu forma de trabajar',
          'Gráficos para ver cómo va tu negocio',
          'Conexión con un servicio externo, como pagos con tarjeta o facturación electrónica',
          'Copia de seguridad automática todos los días',
          'Usuarios sin límite',
        ],
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps móviles',
    color: '#ff5cb3',
    what: 'Una aplicación con tu marca que tus clientes instalan en su celular para ver, pedir o reservar.',
    forYou: [
      'Tienes clientes que te compran seguido',
      'Se te pierden pedidos o reservas entre tantos chats',
      'Quieres avisarles de una oferta sin depender de las redes',
    ],
    whyPrice: 'Es lo que más cuesta porque se instala: hay que probarla en distintos celulares y cumplir las reglas de cada tienda de apps.',
    notIncluded:
      'No incluye las comisiones de los pagos con tarjeta. Google y Apple revisan cada app antes de publicarla y ese tiempo no depende de mí.',
    plans: [
      {
        name: 'Básica',
        price: 900,
        monthly: 50,
        days: 22,
        delivery: '4 a 5 semanas',
        why: 'Es la más económica porque solo muestra tu catálogo: no guarda cuentas ni pedidos.',
        features: [
          'App para Android con tu logo y tus colores',
          'Hasta 5 pantallas',
          'Catálogo con fotos y precios',
          'Botón que abre tu WhatsApp',
          'Se instala con un enlace que tú compartes',
        ],
      },
      {
        name: 'Pro',
        price: 1900,
        monthly: 80,
        days: 37,
        delivery: '7 a 8 semanas',
        recommended: true,
        why: 'Cuesta más porque son dos programas: la app de tus clientes y el panel donde tú los atiendes.',
        features: [
          'Tus clientes crean su cuenta',
          'Piden o reservan desde la app',
          'Reciben avisos en su celular',
          'Panel web para que veas y atiendas los pedidos',
          'Publicada en Google Play',
        ],
      },
      {
        name: 'Premium',
        price: 3600,
        monthly: 120,
        days: 60,
        delivery: '3 meses',
        why: 'Cuesta más porque hay que prepararla y probarla en dos tipos de celular, y cobrar dentro de la app exige más cuidado.',
        features: [
          'También para iPhone',
          'Publicada en Google Play y en App Store',
          'Pagos dentro de la app',
          'Mapa con el avance del pedido',
          'Diseño y animaciones hechos desde cero',
        ],
      },
    ],
  },
];

// "Por qué no todo cuesta igual": qué hay que construir en cada servicio.
// El orden de `cells` es el de SERVICES: página, sistema, app. false = no lleva.
export const BUILD_TABLE = [
  { work: 'Diseñar las pantallas', cells: ['Sí', 'Sí', 'Sí'] },
  { work: 'Guardar ventas, clientes o pedidos', cells: [false, 'Sí', 'Desde Pro'] },
  { work: 'Cuentas con usuario y contraseña', cells: [false, 'Sí', 'Desde Pro'] },
  { work: 'Un panel para que tú lo manejes', cells: [false, 'Sí', 'Desde Pro'] },
  { work: 'Instalarla en distintos celulares', cells: [false, false, 'Sí'] },
  { work: 'Publicarla en la tienda de apps', cells: [false, false, 'Desde Pro'] },
];

// Revisa que puedas cumplir cada paso y cada condición
export const PROCESS = [
  {
    title: 'Me escribes',
    text: 'Me cuentas qué vendes y qué necesitas. Si no sabes qué plan elegir, lo vemos juntos.',
    pay: 'Gratis',
  },
  {
    title: 'Te mando la propuesta',
    text: 'Recibes por escrito qué incluye, cuánto cuesta y para cuándo estará listo.',
    pay: 'Si aceptas, pagas el 50%',
  },
  {
    title: 'Lo construyo y lo vas viendo',
    text: 'Te envío los avances para que pidas cambios antes de que esté terminado.',
    pay: 'No pagas nada',
  },
  {
    title: 'Lo apruebas y lo publico',
    text: 'Lo revisas, lo dejo funcionando y te explico cómo usarlo.',
    pay: 'Pagas el otro 50%',
  },
];

export const PROCESS_NOTE =
  'Puedes pagar con Yape, Plin o transferencia. Tienes 30 días de garantía: si algo falla, lo arreglo sin costo.';

export const ABOUT = {
  title: 'Por qué cobro menos que una agencia',
  paragraphs: [
    'Soy egresado de desarrollo de software, vivo en Perú y trabajo solo. Terminé la carrera hace poco y estoy formando mi cartera de clientes, así que prefiero un precio que puedas pagar y que después me recomiendes.',
    'Tampoco tengo que cubrir una oficina, vendedores ni un equipo grande. Hablas conmigo de principio a fin, y si algo falla me escribes a mí.',
    'Si tu proyecto es demasiado grande para una sola persona, te lo digo antes de cobrarte.',
  ],
};

export const FAQ = [
  {
    q: '¿Cuál me conviene?',
    a: 'Si quieres que te conozcan y te escriban, una página web. Si quieres ordenar tus ventas, tu stock o tus citas, un sistema. Si tus clientes te compran seguido y quieres que pidan desde su celular, una app. Si tienes dudas, empieza por lo más simple.',
  },
  {
    q: '¿El precio puede subir a mitad del proyecto?',
    a: 'No. Antes de empezar te mando por escrito qué incluye y cuánto cuesta. Si después quieres agregar algo, te digo cuánto sería y tú decides.',
  },
  {
    q: '¿Cómo se paga?',
    a: 'La mitad al empezar y la otra mitad cuando lo apruebas, con Yape, Plin o transferencia. La mensualidad empieza cuando tu proyecto ya está publicado; si quieres saber qué cubre en tu caso, pregúntame por WhatsApp.',
  },
  {
    q: '¿Puedo empezar con un plan y subir después?',
    a: 'Sí. Se conserva lo que ya está hecho y te cotizo solo lo que falta.',
  },
  {
    q: '¿Qué necesito tener listo?',
    a: 'Tu logo, fotos y la lista de tus productos o servicios, si los tienes. Si te falta algo, te digo cómo conseguirlo o lo armamos juntos.',
  },
  {
    q: '¿Puedo pedir cambios después de la entrega?',
    a: 'Sí. Si es una falla, la corrijo sin costo durante los 30 días de garantía. Si es algo nuevo, te digo cuánto cuesta antes de hacerlo.',
  },
  {
    q: '¿Atiendes fuera de Lima o de Perú?',
    a: 'Sí, todo se coordina por WhatsApp o videollamada. Junto a los precios hay un botón para verlos en dólares.',
  },
];

// ── Utilidades ──────────────────────────────────────────────
export function formatPrice(soles, currency) {
  if (currency === 'USD') {
    const usd = Math.round(soles / EXCHANGE_RATE);
    return `US$ ${usd.toLocaleString('en-US')}`;
  }
  return `S/ ${soles.toLocaleString('en-US')}`;
}

export function whatsappLink(message = CONTACT.greeting) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject, body = '') {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${CONTACT.email}?${params.toString().replace(/\+/g, '%20')}`;
}
