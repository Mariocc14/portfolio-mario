// Spanish copy for the case studies. Structure, images and channels come from projects.ts;
// only the words live here, matched by slug and, for phases and messages, by position.
import { projects, type Phase, type ProjectDetail } from "./projects";

type MessageEs = { meta: string; title: string; body: string; cta?: string };
type PhaseEs = { title: string; desc: string; messages: MessageEs[] };
type ProjectEs = Partial<
  Pick<
    ProjectDetail,
    "title" | "company" | "shortDesc" | "longDesc" | "role" | "tools" | "timeline" | "challenge" | "solution" | "outcome" | "flowLabel"
  >
> & { phases?: PhaseEs[]; gallery?: string[]; panels?: { alt: string; label: string }[] };

const es: Record<string, ProjectEs> = {
  "event-lifecycle-automation": {
    title: "Ciclo de vida de eventos: diseño, montaje y automatización a escala",
    company: "Diseño de lifecycle · SFMC",
    shortDesc:
      "La comunicación de los eventos estaba fragmentada y dependía de hacerlo todo a mano. Diseñé un ciclo de seis fases (lista de espera, prelanzamiento, lanzamiento, apertura, nuevas fechas y últimos días), totalmente automatizado en SFMC.",
    longDesc:
      "Automatizado en Salesforce Marketing Cloud con plantillas dinámicas y journeys reutilizables que se adaptan a la ciudad, al evento y a la interacción de cada usuario.",
    role: "Responsable de CRM · Estrategia y ejecución de lifecycle",
    timeline: "Continuo, varios lanzamientos",
    challenge:
      "La comunicación de los eventos estaba fragmentada y dependía mucho del trabajo manual. Costaba llevarla a más ciudades y se perdía coherencia, sobre todo en los lanzamientos con más demanda.",
    solution: [
      "Captación en lista de espera y creación de audiencia",
      "Campañas de expectación antes del lanzamiento",
      "Comunicaciones de lanzamiento y de apertura de puertas",
      "Nuevas fechas y reactivación de los últimos días",
    ],
    outcome: [
      "Montar una campaña lleva alrededor de un 60 % menos de tiempo",
      "Despliegue global en distintas ciudades y verticales",
      "Una experiencia coherente en cada lanzamiento",
    ],
    gallery: [
      "Email del evento Cabaret",
      "Email del evento Neon",
      "Lanzamiento del evento Jury",
      "Email del evento WCIB",
      "Email del evento DITD",
    ],
    phases: [
      {
        title: "Lista de espera",
        desc: "Captar el interés en cuanto se anuncia el evento. La audiencia empieza a formarse antes de que haya entradas.",
        messages: [
          { meta: "Fever · Bienvenida", title: "Ya estás en la lista", body: "Gracias por apuntarte. Serás de los primeros en saber cuándo salen las entradas en tu ciudad.", cta: "Crear aviso" },
          { meta: "In-app · Guardado", title: "Guardado en tu lista", body: "Te avisaremos en cuanto se publique esta experiencia.", cta: "Ver lista" },
        ],
      },
      {
        title: "Expectación previa",
        desc: "Crear expectación en los días previos a la venta, para que el lanzamiento llegue a un público que ya está pendiente.",
        messages: [
          { meta: "Fever · Mañana", title: "Entradas a la venta en 24 h", body: "Por estar en la lista de espera, tienes 60 minutos antes que el resto.", cta: "Añadir al calendario" },
          { meta: "Fever · hace 1 h", title: "Atención: la preventa abre a las 09:00", body: "Ponte un aviso. Tendrás 60 minutos de ventaja sobre los demás." },
        ],
      },
      {
        title: "Salida a la venta",
        desc: "Abrir la venta a toda la audiencia. Los segmentos que ya estaban avisados convierten mejor que un envío en frío.",
        messages: [
          { meta: "Fever · Ya a la venta", title: "Entradas a la venta", body: "Elige tu noche en cualquier ciudad, con las fechas que ya habías guardado.", cta: "Reservar" },
          { meta: "Fever · ahora", title: "Acaban de salir las entradas", body: "Tu enlace de la lista de espera está abierto los próximos 60 minutos." },
          { meta: "Fever · WhatsApp", title: "¡Hola! 👋", body: "Las entradas de Candlelight en Madrid ya están a la venta. ¿Te paso el enlace?" },
        ],
      },
      {
        title: "Apertura general",
        desc: "Las entradas se abren a todos los mercados y segmentos cuando terminan la lista de espera y la preventa.",
        messages: [
          { meta: "Fever · Para todos", title: "Puertas abiertas", body: "Las entradas ya están disponibles para todos en cada ciudad. Encuentra tu noche antes de que se agoten.", cta: "Ver fechas" },
          { meta: "In-app · Destacado", title: "Recién abierto: reserva la tuya", body: "Ya hay entradas para las experiencias más guardadas de la semana.", cta: "Ver todo" },
        ],
      },
      {
        title: "Nuevas fechas",
        desc: "Cuando la demanda sigue, las nuevas fechas reactivan a la audiencia que ya existe, sin fricción: un mismo journey que se repite.",
        messages: [
          { meta: "Fever · Recién añadidas", title: "Hemos añadido más fechas", body: "Elige tu noche: tres nuevos pases recién anunciados en Madrid.", cta: "Ver nuevas fechas" },
          { meta: "Fever · hace 9 min", title: "✨ Más fechas disponibles", body: "Elige tu noche: hay 3 pases nuevos en tu ciudad guardada." },
        ],
      },
      {
        title: "Últimos días",
        desc: "Mensajes para quienes aún dudan: pocas plazas, prueba social y una fecha límite clara.",
        messages: [
          { meta: "Fever · Cierra el viernes", title: "Termina este viernes", body: "Quedan muy pocas plazas entre todas las ciudades. Última llamada antes del cierre.", cta: "Conseguir las últimas" },
          { meta: "Fever · hace 1 h", title: "⏳ Últimas plazas", body: "Solo quedan 12 plazas en Madrid. Últimas 48 h." },
          { meta: "Fever · WhatsApp", title: "Última llamada", body: "Termina este viernes y quedan muy pocas plazas en Madrid. ¿Quieres la tuya?" },
        ],
      },
    ],
  },
  "transactional-comms-redesign": {
    title: "Emails transaccionales: diseño, montaje e integración con producto",
    company: "Transaccional · Producto × CRM",
    shortDesc:
      "Rediseño completo de los cuatro emails transaccionales con más tráfico (confirmación de compra, carrito abandonado, recordatorio previo y valoración posterior) para que cada uno funcione como una parte más del producto.",
    longDesc:
      "Una revisión completa de lo que pasa después de la compra: confirmación, recuperación, recordatorio y valoración se rehicieron como parte del producto. Desde el propio email se puede editar la reserva, transferir entradas, invitar a un amigo y descubrir la siguiente experiencia.",
    role: "CRM × Producto · Integración de lifecycle",
    tools: ["SFMC", "AMPscript", "API de Apple Wallet", "SQL", "Figma"],
    timeline: "6 meses",
    challenge:
      "Los emails transaccionales estaban desaprovechados y no iban de la mano ni del producto ni de las oportunidades de venta: sin personalización, sin marca y sin venta cruzada. Cada email era un callejón sin salida en lugar de una puerta de vuelta al producto.",
    solution: [
      "Carrito abandonado: recuperación con contexto, el mismo evento en su ciudad",
      "Confirmación de compra: wallet, invitaciones, transferencia de entradas y venta cruzada en el propio email",
      "Recordatorio previo: entrada con QR, hora, dirección y últimas indicaciones",
      "Valoración posterior: puntuar, compartir fotos y descubrir qué reservar después",
    ],
    outcome: [
      "Aumento de la recompra en todo el recorrido posterior a la compra",
      "Producto y CRM mejor alineados",
      "Nuevas vías de ingresos en emails que antes solo eran \"funcionales\"",
    ],
    gallery: [
      "Carrito abandonado · Fever",
      "Confirmación de compra · Candlelight",
      "Recordatorio previo · Van Gogh",
      "Valoración posterior · Candlelight",
    ],
    phases: [
      {
        title: "Carrito abandonado",
        desc: "Quien se fue a mitad de la compra vuelve con el contexto adecuado: mismo evento, misma ciudad y un camino más corto.",
        messages: [
          { meta: "Fever · ¿Te lo piensas?", title: "Tu próxima gran experiencia te espera", body: "Broadway Sings Taylor Swift, en la misma ciudad y con las butacas que elegiste. Termina en dos toques.", cta: "Completar reserva" },
        ],
      },
      {
        title: "Confirmación de compra",
        desc: "Llega el pedido y el recibo pasa a ser parte del producto: wallet, invitaciones, transferencias y venta cruzada en el mismo email.",
        messages: [
          { meta: "Fever · Entradas confirmadas", title: "Tus entradas están listas", body: "Candlelight: Tributo ai Queen. Añádelas a tu wallet, transfiere una a un amigo o invita a alguien.", cta: "Añadir a Wallet" },
        ],
      },
      {
        title: "Recordatorio previo",
        desc: "Horas antes del evento: entrada con QR, hora, dirección y últimas indicaciones. Tranquilo, útil y sin fricción.",
        messages: [
          { meta: "Fever · Mañana", title: "Ya falta poco", body: "Van Gogh: The Immersive Experience, mañana a las 17:00. Tu QR, la dirección y cómo entrar.", cta: "Ver entrada" },
          { meta: "Fever · ahora", title: "Mañana a las 17:00", body: "Van Gogh: The Immersive Experience. Tu entrada con QR está lista." },
        ],
      },
      {
        title: "Valoración posterior",
        desc: "Horas después: valorar la experiencia, compartir fotos y ver qué reservar luego. El ciclo vuelve a empezar en el CRM.",
        messages: [
          { meta: "Fever · ¿Qué tal fue?", title: "Valora tu experiencia", body: "¿Qué te pareció Candlelight: A Tribute to Coldplay? Toca una estrella, comparte una foto y mira qué reservar después.", cta: "Valorar" },
        ],
      },
    ],
  },
  "tourism-lifecycle": {
    title: "Nueva vertical de negocio (turismo): diseño y montaje del lifecycle",
    shortDesc:
      "Lifecycle creado desde cero para una nueva vertical de turismo. Etapas antes, durante y después del viaje, con momentos de recompra por el camino.",
    longDesc:
      "Una nueva vertical de turismo en Fever necesitaba un programa de lifecycle desde cero. La estrategia convirtió el comportamiento de viaje, la antelación de la reserva y la relación entre origen y destino en un recorrido por etapas, con oportunidades de recompra en cada transición.",
    role: "Estratega de lifecycle",
    timeline: "3 meses",
    challenge:
      "El lanzamiento de una nueva vertical de turismo necesitaba una estrategia de lifecycle desde cero, adaptada al comportamiento de viaje, a la antelación de la reserva y a la relación entre origen y destino.",
    solution: [
      "Etapas antes, durante y después del viaje",
      "Análisis digital de la competencia e investigación sobre el terreno",
      "Campañas optimizadas por etapa, momento y mensaje",
      "Oportunidades de recompra en cada cambio de etapa",
    ],
    outcome: [
      "Nueva vertical lanzada en plazo",
      "Oportunidades de recompra y venta cruzada en todo el recorrido",
      "Un manual de lifecycle reutilizable para futuras verticales",
    ],
    phases: [
      {
        title: "Planificación",
        desc: "Búsqueda e inspiración. El usuario compara destinos y fechas, y se abre la primera oportunidad de venta.",
        messages: [
          { meta: "Fever · Ideas de finde", title: "Planea tu finde en Madrid", body: "Fechas, barrios e imprescindibles, elegidos para los días que estás mirando.", cta: "Empezar a planear" },
          { meta: "In-app · Para tu viaje", title: "Tu selección de Madrid", body: "¿Has guardado 3 experiencias? Estas son las fechas que encajan con tu viaje.", cta: "Ver fechas" },
        ],
      },
      {
        title: "Compra",
        desc: "El momento de la reserva: cruzar origen con destino y antelación con disponibilidad. La venta cruzada aparece en el carrito.",
        messages: [
          { meta: "Fever · Reserva confirmada", title: "Tu viaje a Madrid está reservado", body: "Todo lo de tu estancia, en un solo sitio. ¿Añades Candlelight ya que vienes?", cta: "Añadir una experiencia" },
        ],
      },
      {
        title: "Viaje",
        desc: "De camino a la ciudad: comunicaciones previas a la llegada con información práctica y propuestas de actividades locales.",
        messages: [
          { meta: "Fever · Antes de salir", title: "Madrid en 24 h", body: "Cómo llegar, dónde alojarte cerca de tus planes y las experiencias elegidas para esta noche.", cta: "Ver planes de hoy" },
          { meta: "Fever · hace 1 h", title: "Ya casi estás", body: "Madrid en 24 h. Hemos elegido para ti las experiencias de esta noche." },
        ],
      },
      {
        title: "Evento",
        desc: "La experiencia en directo: recordatorios, acceso con QR e información de última hora. Empieza la fidelización.",
        messages: [
          { meta: "Fever · Esta noche", title: "Tu entrada para esta noche", body: "Candlelight empieza a las 19:30, puertas a las 19:00. Tienes tu QR en la app.", cta: "Abrir entrada" },
          { meta: "Fever · ahora", title: "Las puertas abren en 30 minutos", body: "Tu experiencia Candlelight empieza a las 19:30. Tienes el QR a un toque." },
        ],
      },
      {
        title: "Estancia",
        desc: "La visita se alarga: actividades locales, fidelización y adelantos de los próximos eventos.",
        messages: [
          { meta: "Fever · Ya que estás aquí", title: "Te quedan 2 noches en Madrid", body: "Tres experiencias abiertas cerca de ti esta semana, con plazas para mañana.", cta: "Aprovechar el viaje" },
        ],
      },
      {
        title: "Reactivación",
        desc: "Meses después, recuperar al usuario: nuevos viajes, ciudades guardadas y un recordatorio de que la puerta sigue abierta.",
        messages: [
          { meta: "Fever · Tus ciudades guardadas", title: "¿Hacemos la maleta otra vez?", body: "Hay 12 experiencias nuevas en tus ciudades guardadas.", cta: "Planear mi próximo viaje" },
          { meta: "Fever · hace 2 d", title: "12 experiencias nuevas en tus ciudades", body: "Lisboa y París acaban de añadir fechas. Échales un vistazo." },
        ],
      },
    ],
  },
  "content-cards": {
    title: "Notificaciones en el producto: estrategia multicanal",
    company: "In-product · Notificaciones",
    shortDesc:
      "Un canal propio siempre activo dentro de la app, el producto y la web: content cards, mensajes in-app y avisos de varios tamaños, con la misma segmentación de CRM que el email.",
    longDesc:
      "El alcance del email se había estancado en los lanzamientos con poco margen de tiempo. La app, el producto y la web tenían una audiencia presente, pero ningún espacio conectado al CRM para activarla en tiempo real. La solución fue un sistema de notificaciones con tarjetas in-app, mensajes en el producto y avisos web de varios tamaños, que comparten audiencias y disparadores con el email.",
    role: "CRM × Producto · Activación en el producto",
    tools: ["Braze", "Integración SDK", "SQL", "SFMC", "Figma"],
    timeline: "Continuo, varios espacios",
    challenge:
      "El alcance del email se había estancado en los lanzamientos con poco margen de tiempo. La app, el producto y la web tenían una audiencia presente, pero ningún espacio conectado al CRM para activarla en tiempo real.",
    solution: [
      "Content Cards a través del SDK de la app y la web",
      "Varios tamaños en el producto: banner pequeño, tarjeta mediana y pantalla completa",
      "La misma lógica de segmentación que el email (SQL + SFMC)",
      "Calendario editorial sincronizado entre email, push, in-app y web",
    ],
    outcome: [
      "Un nuevo canal propio, siempre activo",
      "Más alcance en los anuncios de lanzamiento",
      "Varios espacios en el producto para cualquier tipo de lanzamiento",
    ],
    gallery: ["Panel de notificaciones de Magnific, con todas las novedades"],
    panels: [
      { alt: "App de Magnific con el panel de notificaciones abierto en las novedades", label: "Panel de notificaciones" },
      { alt: "Inicio de Magnific, sección de novedades: ocho tarjetas de lanzamientos en una cuadrícula", label: "Novedades en el inicio" },
    ],
  },
  bark: {
    title: "Revisión del onboarding de un marketplace, y el flujo de IA que hay detrás",
    company: "Marketplace · Lifecycle × IA",
    shortDesc:
      "Revisión del onboarding de profesionales en un marketplace, replanteado en torno a lo único que el flujo actual nunca demuestra: que la demanda es real. Caso práctico para una entrevista.",
    role: "Estrategia de CRM · Lifecycle × IA",
    flowLabel: "Del registro a la conversión",
    gallery: [
      "Primer diseño generado con IA: un buen borrador, con demasiado texto",
      "Tras un cambio con criterio humano: la recomendación pasó a ser el foco",
    ],
    phases: [
      {
        title: "Se registra",
        desc: "Día 0. Confirmar la cuenta y decir qué viene después. Nada más, porque en este punto todavía no hay nada que enseñar.",
        messages: [
          { meta: "Bark · Bienvenida", title: "Ya estás dentro", body: "Siguiente paso: completa tu perfil para que los clientes te encuentren. Es lo único que tienes que hacer hoy.", cta: "Completar perfil" },
        ],
      },
      {
        title: "Aparece en las búsquedas",
        desc: "Día 1. El primer hito de verdad: el profesional deja de ser invisible. Es el momento en que Bark empieza a existir para él.",
        messages: [
          { meta: "Bark · Ya visible", title: "Ya apareces en las búsquedas", body: "Los clientes de tu zona pueden encontrarte desde hoy. Así ven tu perfil.", cta: "Ver tu perfil" },
          { meta: "Bark · ahora", title: "Ya apareces en las búsquedas", body: "Así te ven los clientes." },
        ],
      },
      {
        title: "Alguien ve su perfil",
        desc: "La primera prueba objetiva de que hay demanda. Hoy esta señal existe, pero no se usa. Convierte una promesa en algo que el profesional puede comprobar.",
        messages: [
          { meta: "Bark · hace 2 min", title: "Alguien acaba de ver tu perfil", body: "Mira quién te busca y qué necesitaba." },
        ],
      },
      {
        title: "Llega la primera solicitud",
        desc: "El momento de valor: el producto cumple su promesa por primera vez. Llega por push y SMS en minutos, con el trabajo dentro, y no por email un día después.",
        messages: [
          { meta: "Bark · ahora", title: "Nuevo trabajo en tu zona", body: "Responde ya: suele ganar el primero en contestar." },
          { meta: "Bark · SMS", title: "Nueva solicitud", body: "Nuevo trabajo en tu zona. Responde ya, suele ganar el primero en contestar. Abrir: [ENLACE]" },
        ],
      },
      {
        title: "Ahora sí, la prueba",
        desc: "Lo mismo que el flujo actual pide el día 1, pero cuando el profesional ya ha visto demanda real en sus propios datos. Primero van las pruebas.",
        messages: [
          { meta: "Bark · Tu primera semana", title: "Has recibido 3 solicitudes", body: "Empieza tu prueba de 7 días y sigue recibiéndolas.", cta: "Empezar prueba" },
          { meta: "Bark · hace 1 h", title: "Ya llevas 3 solicitudes", body: "Empieza tu prueba de 7 días y sigue recibiéndolas." },
        ],
      },
      {
        title: "Antes del primer cobro",
        desc: "El día 5 justifica el precio con los datos del propio profesional. El día 6 dice qué se cobrará y qué incluye, con la opción de cancelar a la vista: eso es lo que evita las devoluciones.",
        messages: [
          { meta: "Bark · Tu semana", title: "12 personas te han encontrado esta semana", body: "Tu plan empieza mañana. Esto es lo que incluye, lo que se te cobrará y cómo cancelarlo.", cta: "Revisar tu plan" },
          { meta: "Bark · ahora", title: "Tu plan empieza mañana", body: "12 personas te han encontrado esta semana. Revisa lo que incluye." },
        ],
      },
    ],
  },
};

const phasesEs = (base: Phase[], tr: PhaseEs[]): Phase[] =>
  base.map((p, i) => ({
    ...p,
    title: tr[i].title,
    desc: tr[i].desc,
    artifacts: p.artifacts?.map((a, j) => ({ ...a, ...tr[i].messages[j] })),
  }));

export const projectsEs: ProjectDetail[] = projects.map((p) => {
  const { phases, gallery, panels, ...copy } = es[p.slug] ?? {};
  return {
    ...p,
    ...copy,
    phases: p.phases && phases ? phasesEs(p.phases, phases) : p.phases,
    gallery: p.gallery.map((g, i) => ({ ...g, alt: gallery?.[i] ?? g.alt })),
    panelViews: p.panelViews?.map((v, i) => ({ ...v, ...panels?.[i] })),
  };
});
