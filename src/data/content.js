// ─────────────────────────────────────────────────────────────
//  TODO el contenido de la página vive aquí.
//  Para cambiar precios, textos o datos de contacto, edita este archivo.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  whatsapp: '51917605578', // código de país + número, sin "+" ni espacios
  whatsappDisplay: '+51 917 605 578',
  email: 'neutro.lex1@gmail.com',
};

// Soles por cada dólar. Actualízalo cuando cambie el tipo de cambio.
export const EXCHANGE_RATE = 3.75;

export const BRAND = {
  name: 'NEUTRO - LEX',
  tagline: 'Sistemas web, páginas web y apps móviles, hechos a la medida de tu negocio.',
};

export const SERVICES = [
  {
    id: 'paginas',
    title: 'Páginas web',
    summary: 'Tu negocio en internet, con un diseño que se ve bien en el celular y lleva a tus clientes directo a tu WhatsApp.',
    description:
      'Una página para que te encuentren, sepan qué ofreces y te escriban. La diseño desde cero para tu marca, rápida y lista para compartir en tus redes.',
    ideal: 'Emprendimientos, profesionales independientes, tiendas y restaurantes.',
    plans: [
      {
        name: 'Básica',
        price: 100,
        monthly: 25,
        delivery: '3 a 5 días',
        features: [
          '1 página con tu información y servicios',
          'Diseño adaptado al celular',
          'Botón directo a tu WhatsApp',
          'Enlace a tus redes sociales',
        ],
      },
      {
        name: 'Profesional',
        price: 250,
        monthly: 35,
        delivery: '1 a 2 semanas',
        featured: true,
        features: [
          'Hasta 5 secciones (inicio, servicios, galería, nosotros, contacto)',
          'Animaciones al hacer scroll',
          'Formulario de contacto',
          'Mapa de ubicación de Google',
          'Dominio propio (tunegocio.com)',
        ],
      },
      {
        name: 'Premium',
        price: 500,
        monthly: 45,
        delivery: '2 a 3 semanas',
        features: [
          'Diseño 100% a medida de tu marca',
          'Animaciones 3D como las de esta página',
          'Hasta 8 secciones',
          'Optimización para aparecer en Google (SEO básico)',
          'Estadísticas de visitas',
          '2 rondas de cambios incluidas',
        ],
      },
    ],
  },
  {
    id: 'sistemas',
    title: 'Sistemas web',
    summary: 'Herramientas para organizar tu negocio: ventas, inventario, citas o clientes, desde cualquier navegador.',
    description:
      'Un sistema a tu medida para dejar el cuaderno y el Excel. Tú y tu equipo entran con usuario y contraseña desde la computadora o el celular, y toda la información queda en un solo lugar.',
    ideal: 'Tiendas, consultorios, talleres, academias y negocios con varios trabajadores.',
    plans: [
      {
        name: 'Inicial',
        price: 900,
        monthly: 60,
        delivery: '3 a 4 semanas',
        features: [
          '1 módulo a elegir (ventas, inventario, citas o clientes)',
          'Acceso con usuario y contraseña',
          'Hasta 3 usuarios',
          'Reportes básicos',
        ],
      },
      {
        name: 'Negocio',
        price: 1800,
        monthly: 80,
        delivery: '5 a 7 semanas',
        featured: true,
        features: [
          'Hasta 3 módulos conectados entre sí',
          'Roles y permisos (administrador, vendedor…)',
          'Usuarios ilimitados',
          'Reportes y exportación a Excel',
          'Capacitación para tu equipo',
        ],
      },
      {
        name: 'Avanzado',
        price: 3500,
        monthly: 120,
        delivery: '2 a 3 meses',
        features: [
          'Módulos ilimitados, diseñados según tu proceso',
          'Panel con gráficos de tu negocio',
          'Conexión con otros servicios (pagos, facturación, correo)',
          'Copias de seguridad automáticas',
          'Soporte prioritario',
        ],
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps móviles',
    summary: 'Tu propia aplicación para Android y iPhone, para que tus clientes compren, reserven o te sigan desde el celular.',
    description:
      'Una app con tu marca en el celular de tus clientes. Puede mostrar tu catálogo, recibir pedidos o reservas y enviarles avisos con tus novedades.',
    ideal: 'Negocios con clientes frecuentes, deliverys, gimnasios, servicios por reserva.',
    plans: [
      {
        name: 'Básica',
        price: 1200,
        monthly: 60,
        delivery: '4 a 5 semanas',
        features: [
          'App para Android',
          'Hasta 5 pantallas',
          'Catálogo de productos o servicios',
          'Botón de contacto por WhatsApp',
        ],
      },
      {
        name: 'Pro',
        price: 2500,
        monthly: 90,
        delivery: '6 a 8 semanas',
        featured: true,
        features: [
          'App para Android y iPhone',
          'Registro e inicio de sesión de clientes',
          'Pedidos o reservas desde la app',
          'Notificaciones en el celular',
          'Panel web para administrar el contenido',
        ],
      },
      {
        name: 'Premium',
        price: 5000,
        monthly: 150,
        delivery: '2 a 3 meses',
        features: [
          'Todo lo del plan Pro',
          'Pagos dentro de la app',
          'Mapa y seguimiento de pedidos',
          'Diseño y animaciones a medida',
          'Publicación en Google Play y App Store',
        ],
      },
    ],
  },
];

// Garantías cortas que se ven en el inicio, debajo de los botones
export const HERO_PERKS = ['Cotización gratis', 'Pagas el 50% al final', '30 días de garantía']

// Rubros que pasan en la cinta animada
export const INDUSTRIES = [
  'Restaurantes',
  'Tiendas',
  'Consultorios',
  'Gimnasios',
  'Academias',
  'Talleres',
  'Inmobiliarias',
  'Salones de belleza',
  'Deliverys',
  'Profesionales independientes',
]

// "¿Te pasa esto?": problema del cliente → cómo lo resuelvo
export const PAINS = [
  {
    problem: 'Respondes las mismas preguntas por WhatsApp todo el día',
    solution: 'Una página con tus servicios, precios y horarios responde por ti, incluso de madrugada.',
  },
  {
    problem: 'Llevas tus ventas o tu inventario en un cuaderno o en Excel',
    solution: 'Un sistema te dice cuánto vendiste, qué falta y cuánto ganas, con un clic.',
  },
  {
    problem: 'Tus clientes te buscan en Google y no te encuentran',
    solution: 'Tu negocio aparece en internet con una página rápida, clara y con tu marca.',
  },
  {
    problem: 'Pierdes pedidos y reservas entre tantos mensajes',
    solution: 'Una app ordena tus pedidos y le avisa a tu cliente cuando está listo.',
  },
]

// "Así podría verse tu negocio": paneles con scroll horizontal (ejemplos con un negocio ficticio)
export const SHOWCASE = [
  {
    id: 'paginas',
    word: 'WEB',
    label: 'Página web',
    title: 'Una página que trabaja por ti',
    text: 'Muestra tus productos, precios y horarios, y lleva a cada visitante directo a tu WhatsApp.',
  },
  {
    id: 'sistemas',
    word: 'SISTEMAS',
    label: 'Sistema web',
    title: 'Tus números, siempre a la vista',
    text: 'Ventas del día, productos por agotarse y pedidos pendientes, desde la computadora o el celular.',
  },
  {
    id: 'apps',
    word: 'APPS',
    label: 'App móvil',
    title: 'Tu negocio en el celular de tus clientes',
    text: 'Pedidos, reservas y avisos al instante, con tu marca en la pantalla de su teléfono.',
  },
]

// Guía rápida: "¿Cuál necesito?" → lleva al servicio indicado
export const GUIDE = [
  { need: 'Quiero que me encuentren en internet y me escriban', serviceId: 'paginas' },
  { need: 'Quiero ordenar mis ventas, inventario o citas', serviceId: 'sistemas' },
  { need: 'Quiero que mis clientes compren o reserven desde su celular', serviceId: 'apps' },
]

// Condiciones que se muestran debajo de los servicios. Revisa que todas las puedas cumplir.
export const TERMS = [
  { title: 'Cotización gratis', text: 'Te digo el precio exacto antes de empezar, sin compromiso.' },
  { title: '50% al inicio, 50% al entregar', text: 'Pagas la segunda mitad cuando ya ves tu proyecto funcionando.' },
  { title: 'Yape, Plin o transferencia', text: 'Paga como te sea más cómodo.' },
  { title: '30 días de garantía', text: 'Si algo falla después de la entrega, lo corrijo sin costo.' },
]

export const PROCESS = [
  {
    title: 'Me cuentas tu idea',
    text: 'Conversamos por WhatsApp o llamada sobre tu negocio y lo que necesitas. Sin compromiso.',
  },
  {
    title: 'Te muestro el diseño',
    text: 'Preparo una propuesta visual para que veas cómo quedará antes de programar.',
  },
  {
    title: 'Lo construyo',
    text: 'Desarrollo tu proyecto y te envío avances para que opines en cada etapa.',
  },
  {
    title: 'Lo publico y te acompaño',
    text: 'Lo dejo funcionando en internet y sigo disponible para soporte y mejoras.',
  },
];

export const ABOUT = {
  title: 'Hola, soy Neutro-Lex',
  paragraphs: [
    'Soy desarrollador de software en Perú. Creo páginas web, sistemas y aplicaciones para negocios que quieren crecer con tecnología, sin pagar precios de agencia.',
    'Trabajo directamente contigo, sin intermediarios: hablas con la misma persona que diseña y programa tu proyecto, desde la primera idea hasta que está funcionando.',
  ],
};

export const FAQ = [
  {
    q: '¿Cuánto demora mi proyecto?',
    a: 'Depende del plan. Una página básica puede estar lista en 3 a 5 días; un sistema o una app toma de unas semanas a unos meses. Cada plan indica su tiempo aproximado.',
  },
  {
    q: '¿Cómo se paga?',
    a: 'Normalmente 50% al empezar y 50% al entregar. Puedes pagar por Yape, Plin o transferencia bancaria. La mensualidad empieza cuando tu proyecto ya está publicado.',
  },
  {
    q: '¿Puedo pedir cambios después?',
    a: 'Sí. Durante el desarrollo revisamos juntos cada avance, y después de la entrega puedes pedirme mejoras o cambios cuando los necesites.',
  },
  {
    q: '¿Qué necesito tener listo?',
    a: 'Solo tu idea y, si los tienes, tu logo, fotos y textos. Si te falta algo, te ayudo a prepararlo.',
  },
  {
    q: '¿Trabajas con clientes fuera de Perú?',
    a: 'Sí. Todo se coordina en línea y puedes ver los precios en dólares con el botón S/ | US$.',
  },
  {
    q: '¿Y si no sé qué plan elegir?',
    a: 'Escríbeme y cuéntame qué necesitas. Te recomiendo el plan que mejor encaje, o armamos uno a tu medida.',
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

export function whatsappLink(message) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject, body = '') {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${CONTACT.email}?${params.toString().replace(/\+/g, '%20')}`;
}
