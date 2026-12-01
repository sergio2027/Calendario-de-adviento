// ============================================================================
// CÓMO AGREGAR MÁS DÍAS:
// 1. Busca el día que quieres activar (del 6 al 31).
// 2. Cambia `ready: false` a `ready: true`.
// 3. Escribe tu `title`, `category`, `icon`, `message` y `activity`.
// 4. Guarda el archivo y súbelo a GitHub Pages. ¡Listo!
// ============================================================================

const ADVENT_DAYS = [
  // --- DÍAS 1 AL 5 LISTOS PARA ABRIR DÍA A DÍA ---
  {
    day: 1,
    ready: true,
    title: "Día 1 · Para Ti",
    category: "Video Especial",
    icon: "🎬",
    videoUrl: "https://www.youtube.com/embed/mkubSfTlgM4?rel=0",
    videoLink: "https://youtu.be/mkubSfTlgM4?si=UMdv9EZEz94kx7yr",
    videoThumb: "https://img.youtube.com/vi/mkubSfTlgM4/hqdefault.jpg",
    message: "Feliz navidad mi amor lindo",
    activity: "Dale play al video y disfruta este primer día de nuestro calendario."
  },
  {
    day: 2,
    ready: true,
    title: "Misión: Dulce Navideño",
    category: "Reto Dulce",
    icon: "🍬",
    countdownTarget: "2026-12-02T18:00:00",
    countdownLabel: "⏳ Plazo límite de entrega · 2 de diciembre, 6:00 PM",
    message:
      "Hoy recibirás un dulce navideño especial, pero atención: tu enamorado tiene plazo máximo hasta las 6:00 PM para entregártelo.",
    activity:
      "Si el reloj llega a cero y no hay dulce en tus manos, deberá cumplir una penitencia impuesta por su hermosa novia. 😌🍭⚖️"
  },
  {
    day: 3,
    ready: true,
    title: "Un Abrazo de Esos que Derriten el Frío",
    category: "Vale",
    icon: "🫂",
    message:
      "Dicen que algunos abrazos tienen el poder de derretir hasta el invierno más largo. El tuyo es mi lugar favorito.",
    activity: "Canjeable hoy por un abrazo largo de 30 segundos sin soltar y muchos besos."
  },
  {
    day: 4,
    ready: true,
    title: "Banda Sonora de Nuestro Diciembre",
    category: "Música",
    icon: "🎶",
    message:
      "Toda gran historia mágica tiene una melodía inolvidable. Quiero que este mes tenga canciones que nos recuerden a nosotros.",
    activity: "Agreguemos 3 canciones navideñas o de películas que nos encanten a una playlist compartida."
  },
  {
    day: 5,
    ready: true,
    title: "Dulce Antojo Invernal",
    category: "Sorpresa",
    icon: "🧁",
    message:
      "Un pequeño detalle dulce para alegrarte el día y recordarte lo mucho que me importas.",
    activity: "Hoy te invito (o te preparo) tu postre o snack favorito."
  },

  // --- DÍAS 6 AL 31 POR COMPLETAR (cambia ready: true cuando los cargues) ---
  {
    day: 6,
    ready: false,
    title: "Sorpresa del Día 6",
    category: "Cita",
    icon: "✨",
    message: "Aquí va tu mensaje especial para el día 6.",
    activity: "Aquí va el plan, vale o sorpresa del día 6."
  },
  {
    day: 7,
    ready: false,
    showIconWhenLocked: true,
    title: "Día de las Velitas",
    category: "Velitas",
    icon: "🕯️",
    message: "Aquí va tu mensaje especial para el Día de las Velitas.",
    activity: "Aquí va el plan, vale o sorpresa del día 7."
  },
  {
    day: 8,
    ready: false,
    title: "Sorpresa del Día 8",
    category: "Vale",
    icon: "❄️",
    message: "Aquí va tu mensaje especial para el día 8.",
    activity: "Aquí va el plan, vale o sorpresa del día 8."
  },
  {
    day: 9,
    ready: false,
    title: "Sorpresa del Día 9",
    category: "Reto",
    icon: "🏰",
    message: "Aquí va tu mensaje especial para el día 9.",
    activity: "Aquí va el plan, vale o sorpresa del día 9."
  },
  {
    day: 10,
    ready: false,
    title: "Sorpresa del Día 10",
    category: "Recuerdo",
    icon: "📸",
    message: "Aquí va tu mensaje especial para el día 10.",
    activity: "Aquí va el plan, vale o sorpresa del día 10."
  },
  {
    day: 11,
    ready: false,
    title: "Sorpresa del Día 11",
    category: "Cita",
    icon: "☕",
    message: "Aquí va tu mensaje especial para el día 11.",
    activity: "Aquí va el plan, vale o sorpresa del día 11."
  },
  {
    day: 12,
    ready: false,
    title: "Sorpresa del Día 12",
    category: "Vale",
    icon: "🎟️",
    message: "Aquí va tu mensaje especial para el día 12.",
    activity: "Aquí va el plan, vale o sorpresa del día 12."
  },
  {
    day: 13,
    ready: false,
    title: "Sorpresa del Día 13",
    category: "Carta",
    icon: "🌠",
    message: "Aquí va tu mensaje especial para el día 13.",
    activity: "Aquí va el plan, vale o sorpresa del día 13."
  },
  {
    day: 14,
    ready: false,
    title: "Sorpresa del Día 14",
    category: "Reto",
    icon: "🎲",
    message: "Aquí va tu mensaje especial para el día 14.",
    activity: "Aquí va el plan, vale o sorpresa del día 14."
  },
  {
    day: 15,
    ready: false,
    title: "Sorpresa del Día 15",
    category: "Sorpresa",
    icon: "🎄",
    message: "Aquí va tu mensaje especial para el día 15.",
    activity: "Aquí va el plan, vale o sorpresa del día 15."
  },
  {
    day: 16,
    ready: false,
    title: "Sorpresa del Día 16",
    category: "Cita",
    icon: "🍪",
    message: "Aquí va tu mensaje especial para el día 16.",
    activity: "Aquí va el plan, vale o sorpresa del día 16."
  },
  {
    day: 17,
    ready: false,
    title: "Sorpresa del Día 17",
    category: "Vale",
    icon: "🎟️",
    message: "Aquí va tu mensaje especial para el día 17.",
    activity: "Aquí va el plan, vale o sorpresa del día 17."
  },
  {
    day: 18,
    ready: false,
    title: "Sorpresa del Día 18",
    category: "Cine Disney",
    icon: "⛄",
    message: "Aquí va tu mensaje especial para el día 18.",
    activity: "Aquí va el plan, vale o sorpresa del día 18."
  },
  {
    day: 19,
    ready: false,
    title: "Sorpresa del Día 19",
    category: "Carta",
    icon: "💌",
    message: "Aquí va tu mensaje especial para el día 19.",
    activity: "Aquí va el plan, vale o sorpresa del día 19."
  },
  {
    day: 20,
    ready: false,
    title: "Sorpresa del Día 20",
    category: "Música",
    icon: "🎧",
    message: "Aquí va tu mensaje especial para el día 20.",
    activity: "Aquí va el plan, vale o sorpresa del día 20."
  },
  {
    day: 21,
    ready: false,
    title: "Sorpresa del Día 21",
    category: "Cita",
    icon: "❄️",
    message: "Aquí va tu mensaje especial para el día 21.",
    activity: "Aquí va el plan, vale o sorpresa del día 21."
  },
  {
    day: 22,
    ready: false,
    title: "Sorpresa del Día 22",
    category: "Sorpresa",
    icon: "🎁",
    message: "Aquí va tu mensaje especial para el día 22.",
    activity: "Aquí va el plan, vale o sorpresa del día 22."
  },
  {
    day: 23,
    ready: false,
    title: "Sorpresa del Día 23",
    category: "Carta",
    icon: "🕯️",
    message: "Aquí va tu mensaje especial para el día 23.",
    activity: "Aquí va el plan, vale o sorpresa del día 23."
  },
  {
    day: 24,
    ready: false,
    vibrant: true,
    badge: "✨ Nochebuena",
    title: "¡Feliz Nochebuena!",
    category: "Gran Especial",
    icon: "🌟",
    message: "Aquí va tu mensaje vibrante y especial para Nochebuena.",
    activity: "Aquí va la sorpresa o regalo especial del día 24."
  },
  {
    day: 25,
    ready: false,
    title: "Sorpresa del Día 25",
    category: "Cita",
    icon: "🎅",
    message: "Aquí va tu mensaje especial para el día 25.",
    activity: "Aquí va el plan, vale o sorpresa del día 25."
  },
  {
    day: 26,
    ready: false,
    title: "Sorpresa del Día 26",
    category: "Vale",
    icon: "🛋️",
    message: "Aquí va tu mensaje especial para el día 26.",
    activity: "Aquí va el plan, vale o sorpresa del día 26."
  },
  {
    day: 27,
    ready: false,
    title: "Sorpresa del Día 27",
    category: "Recuerdo",
    icon: "🏆",
    message: "Aquí va tu mensaje especial para el día 27.",
    activity: "Aquí va el plan, vale o sorpresa del día 27."
  },
  {
    day: 28,
    ready: false,
    title: "Sorpresa del Día 28",
    category: "Reto",
    icon: "🧭",
    message: "Aquí va tu mensaje especial para el día 28.",
    activity: "Aquí va el plan, vale o sorpresa del día 28."
  },
  {
    day: 29,
    ready: false,
    title: "Sorpresa del Día 29",
    category: "Música",
    icon: "💃",
    message: "Aquí va tu mensaje especial para el día 29.",
    activity: "Aquí va el plan, vale o sorpresa del día 29."
  },
  {
    day: 30,
    ready: false,
    title: "Sorpresa del Día 30",
    category: "Carta",
    icon: "⏳",
    message: "Aquí va tu mensaje especial para el día 30.",
    activity: "Aquí va el plan, vale o sorpresa del día 30."
  },
  {
    day: 31,
    ready: false,
    vibrant: true,
    badge: "🎆 Gran Final",
    title: "¡Gran Final y Feliz Año Nuevo!",
    category: "Gran Final",
    icon: "🎆",
    message: "Aquí va tu mensaje vibrante de despedida del año.",
    activity: "Aquí va el plan o deseo especial del día 31."
  }
];
