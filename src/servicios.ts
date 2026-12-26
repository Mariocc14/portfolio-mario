/* Copy for the two Spanish-only pages: /es/servicios (small companies) and /es/formacion
   (schools and training centres). Kept out of the components because seo.ts reads it too. */
import type { AuditSample } from "./audits";

export const servicios = {
  title: "CRM y automatización para pymes",
  description:
    "Ordeno tus contactos en un CRM y automatizo la respuesta y el seguimiento de cada consulta, para que ninguna se quede sin contestar. Primera revisión gratis.",
  sample: {
    domain: "tuacademia.es",
    steps: [
      { name: "Mira un curso en tu web", status: "Lunes, 10:02", state: "ok" },
      { name: "Pide información", status: "Lunes, 10:14", state: "ok" },
      { name: "Espera respuesta", state: "leak" },
      { name: "Se apunta en otra academia", status: "Jueves", state: "lost" },
    ],
    leak: "0 respuestas en 3 días",
    fix: {
      kind: "email",
      brand: "Tu Academia",
      to: "Laura",
      subject: "Diseño de interiores: fechas y horario",
      time: "10:15",
      letter: {
        paragraphs: [
          "Hola, Laura:",
          "Gracias por escribirnos. El curso empieza el martes 2 de marzo y las clases son martes y jueves, de 18:00 a 20:00. Quedan 6 plazas.",
          "Te adjunto el programa completo.",
          "¿Te llamo mañana a las 11:00 y lo vemos? Si te viene mejor otra hora, responde a este email.",
        ],
        signature: ["Marta Ruiz", "Tu Academia"],
        attachment: "Programa del curso.pdf",
      },
    },
  } satisfies AuditSample,
  includes: [
    {
      title: "Tus contactos, en un solo sitio",
      body: "Paso a un CRM lo que hoy está en Excel, en el correo y en el móvil de cada uno. Limpio, sin duplicados y con el estado de cada consulta a la vista.",
    },
    {
      title: "Respuesta al momento",
      body: "Quien pregunta recibe enseguida una respuesta útil, y a tu equipo le llega un aviso con todo lo que necesita para llamar.",
    },
    {
      title: "Seguimiento y reactivación",
      body: "Quien no compra a la primera recibe un par de mensajes bien pensados. Y volvemos a hablar con los antiguos clientes que te dieron permiso.",
    },
  ],
  steps: [
    {
      title: "Me dejas tu web",
      body: "Dos minutos: el formulario de abajo y por dónde te suelen llegar las consultas.",
    },
    {
      title: "Te escribo como un cliente más",
      body: "Pido información como haría cualquiera y apunto cuánto tarda la respuesta, qué llega y qué no llega nunca.",
    },
    {
      title: "Te enseño los tres fallos",
      body: "Una página privada con lo que he visto y uno de los mensajes ya rehecho. Si quieres, lo repasamos en 20 minutos.",
    },
  ],
  setup: {
    name: "Puesta en marcha",
    after:
      "Después de la revisión, cuando los dos sabemos qué hay que hacer, te paso una propuesta cerrada. Si quieres, sigo cada mes con los cambios, las mejoras y un informe claro de resultados.",
    items: [
      "CRM elegido y configurado, con tus contactos importados",
      "Formulario, email y WhatsApp conectados al CRM",
      "Respuesta automática y aviso a la persona adecuada",
      "Seguimiento para quien pidió información y no compró",
      "Una sesión con tu equipo para que lo use desde el primer día",
    ],
  },
  proof: ["event-lifecycle-automation", "transactional-comms-redesign", "content-cards"],
  faq: [
    {
      q: "¿La revisión es gratis de verdad?",
      a: "Sí. Si te sirve, el siguiente paso es la puesta en marcha. Si no, te quedas con la revisión.",
    },
    {
      q: "¿Qué CRM usas?",
      a: "El que mejor te encaje. Si ya tienes uno, empezamos por aprovecharlo. He trabajado con Odoo, Brevo, Salesforce Marketing Cloud y Braze.",
    },
    {
      q: "¿Y si las consultas llegan por teléfono?",
      a: "También se puede cubrir. Soy cofundador de Sprintia, un asistente de voz con IA que contesta llamadas y reserva citas en tu calendario.",
    },
    {
      q: "¿Vas a escribir a gente que no me conoce?",
      a: "No. Solo escribimos a tus clientes y a quien te haya dado permiso, que es lo que marca la ley en España.",
    },
    {
      q: "¿Quién está detrás?",
      a: "Mario Calvo, consultor de CRM y automatización. He diseñado comunicaciones para más de 50 millones de usuarios, en empresas como Fever y Magnific, y ahora trabajo en The Knot Worldwide.",
    },
  ],
  channels: ["Formulario web", "Teléfono", "WhatsApp", "Instagram", "Email", "En persona"],
};

export const formacion = {
  title: "Clases de CRM, automatización e IA",
  description:
    "Profesional de CRM y automatización disponible para dar clase en universidades, escuelas y centros de formación: masterclass, módulos de máster y cursos online, con casos reales.",
  topics: [
    {
      title: "CRM y ciclo de vida del cliente",
      body: "Del primer registro a la recompra: qué mensaje enviar, cuándo y por qué canal. Con journeys reales, desmontados paso a paso.",
    },
    {
      title: "Automatización de marketing",
      body: "Segmentación, disparadores, pruebas A/B y métricas. Cómo se monta en herramientas como Salesforce Marketing Cloud, Braze o Brevo.",
    },
    {
      title: "IA aplicada al trabajo de marketing",
      body: "Flujos con agentes de IA para investigar, escribir, maquetar y revisar campañas. Qué delegar, qué revisar y dónde falla.",
    },
    {
      title: "Email que llega",
      body: "Entregabilidad, autenticación, calentamiento de dominios y revisión antes de enviar. La parte que casi nadie enseña.",
    },
    {
      title: "Datos y SQL para marketing",
      body: "Lo justo de SQL para crear audiencias y responder preguntas de negocio sin depender de otro equipo.",
    },
    {
      title: "De la idea al producto con IA",
      body: "Cómo he diseñado y lanzado mis propias apps con ayuda de la IA: alcance, prototipo, lanzamiento y aprendizaje.",
    },
  ],
  formats: [
    { title: "Masterclass", body: "Una sesión de 1 a 3 horas con un caso real y un ejercicio." },
    { title: "Módulo de máster o posgrado", body: "Varias sesiones con temario, práctica guiada y proyecto final." },
    { title: "Curso online", body: "En directo o grabado, con materiales y plantillas que el alumno se queda." },
    { title: "Formación para empresas", body: "Adaptada a las herramientas y a los datos del equipo." },
  ],
  numbers: [
    { value: "50 M+", label: "usuarios en mis programas de CRM" },
    { value: "40+", label: "mercados" },
    { value: "+18 %", label: "de reactivación de usuarios" },
    { value: "+25 %", label: "de clics en push" },
  ],
};
