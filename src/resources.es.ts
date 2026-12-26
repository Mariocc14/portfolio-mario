// Spanish versions of the articles in resources.ts. Dates, formats and downloads come from
// there; the words live here, matched by slug.
import { resources, type Resource } from "./resources";

type ResourceEs = Pick<Resource, "title" | "subtitle" | "category" | "body">;

const es: Record<string, ResourceEs> = {
  "domain-warm-up": {
    title: "Cómo calentar bien un dominio de envío",
    subtitle:
      "Por qué importa, qué hacer las primeras cuatro semanas y los errores que cuestan meses de arreglar.",
    category: "Entregabilidad",
    body: [
      {
        type: "p",
        text:
          "Cuando empiezas a enviar desde un dominio nuevo, los proveedores de correo (Gmail, Outlook, Yahoo) no saben nada de ti. No pueden distinguir si eres un remitente legítimo o un spammer. Sin un buen calentamiento, tus campañas acaban en spam, tu reputación se hunde y, lo que es peor, también empiezan a bloquearse tus emails transaccionales: confirmaciones de pedido, cambios de contraseña, recordatorios.",
      },
      {
        type: "p",
        text:
          "Calentar un dominio es construir esa reputación poco a poco. No es opcional: es la diferencia entre años de buena entregabilidad y meses intentando salir del agujero.",
      },
      { type: "h2", text: "Por qué importa" },
      {
        type: "ul",
        items: [
          "Reputación de remitente. Los proveedores guardan una puntuación por dominio y por IP. Sube despacio cuando lo haces bien y baja rápido cuando lo haces mal. Si caes en una lista negra como Spamhaus, salir lleva semanas y cambios de fondo, no una disculpa.",
          "La interacción es la señal principal. Gmail mira qué parte de tus emails se abre, se responde o se marca como spam en los primeros minutos. Si tu primer envío de 5.000 emails solo tiene un 5 % de aperturas, el algoritmo lo interpreta como spam.",
          "Protege tus emails transaccionales. Si marketing y transaccional comparten dominio sin separación, una caída de reputación en marketing arrastra al transaccional. Eso son pedidos sin confirmar, contraseñas que no llegan y un coste directo en soporte.",
        ],
      },
      { type: "h2", text: "El plan de cuatro semanas" },
      {
        type: "p",
        text:
          "Es la progresión habitual para un dominio nuevo. Adapta los volúmenes al tamaño de tu lista: lo que importa es el ritmo de crecimiento, no las cifras exactas.",
      },
      {
        type: "ul",
        items: [
          "Semana 1: de 50 a 200 envíos al día, solo a tu segmento más activo (quien ha interactuado en los últimos 30 días). Objetivos: aperturas por encima del 40 %, rebotes por debajo del 1 % y quejas de spam por debajo del 0,05 %.",
          "Semana 2: de 500 a 2.000 envíos al día. Añade un segundo nivel de interacción (activos en los últimos 60 días). Mantén la calidad del contenido.",
          "Semana 3: de 5.000 a 10.000 envíos al día. Empieza a mezclar segmentos menos activos. Mira Google Postmaster Tools a diario.",
          "Semana 4: volumen completo. Vigila rebotes, quejas de spam, aperturas y reputación del dominio. Si algo se mueve, baja el volumen.",
        ],
      },
      { type: "h2", text: "Señales que vigilar" },
      {
        type: "ul",
        items: [
          "Rebotes por debajo del 2 %",
          "Quejas de spam por debajo del 0,1 %",
          "Aperturas por encima del 20 % durante todo el calentamiento",
          "Reputación en Google Postmaster Tools en Media o Alta, nunca Baja",
          "Llegada a la bandeja de entrada por encima del 85 % (con GlockApps o una prueba parecida)",
        ],
      },
      { type: "h2", text: "Errores habituales" },
      {
        type: "ul",
        items: [
          "Empezar a volumen completo. Es el error número uno: acaba con un dominio en 48 horas.",
          "Enviar a una lista antigua sin limpiarla. Si llevas seis meses sin enviar, verifícala antes (Kickbox, NeverBounce). Cada rebote duro daña la reputación.",
          "SPF, DKIM y DMARC mal configurados. Sin ellos, los proveedores te tratan como sospechoso desde el principio.",
          "Mezclar transaccional y marketing en el mismo subdominio. Sepáralos: mail.tudominio.com para marketing y notificaciones.tudominio.com para transaccional.",
          "No mirar Postmaster Tools. Es gratis y son los datos del propio Google. Sin él, vas a ciegas.",
        ],
      },
      {
        type: "quote",
        text:
          "Un calentamiento bien hecho son cuatro semanas de paciencia. Mal hecho, son meses de recuperación, más las ventas perdidas por los emails transaccionales bloqueados.",
      },
    ],
  },
  "bulk-sender-requirements": {
    title: "Las normas para envíos masivos, y qué falla primero si no las cumples",
    subtitle:
      "Gmail y Outlook ya exigen autenticación y límites de quejas a quien envía mucho volumen. Los requisitos exactos, las cifras reales y el orden en que fallan las cosas.",
    category: "Entregabilidad",
    body: [
      {
        type: "p",
        text:
          "Durante años, los requisitos de envío fueron recomendaciones. Ahora se hacen cumplir. Si envías mucho volumen a Gmail o a Outlook y tu autenticación está incompleta, tus emails no acaban en spam: se rechazan en la puerta, y tus destinatarios nunca saben que existieron.",
      },
      {
        type: "p",
        text:
          "Lo frustrante es que casi nada de esto tiene que ver con el contenido. Son registros DNS y cabeceras, en su mayoría medio día de trabajo, y es lo que separa un programa que llega de otro que deja de llegar sin avisar.",
      },
      { type: "h2", text: "Si te afecta o no" },
      {
        type: "ul",
        items: [
          "Google: desde el 1 de febrero de 2024, quien envía más de 5.000 mensajes al día a cuentas personales de Gmail tiene que cumplir sus requisitos para remitentes masivos.",
          "Microsoft: considera remitente de alto volumen a quien envía 5.000 mensajes o más al día a sus servicios de consumo, contados por dominio en la dirección 5322.From.",
          "El umbral no es un interruptor que puedas volver a apagar. Una vez lo cruzas, dalo por permanente y asume que todos los proveedores van en la misma dirección.",
        ],
      },
      {
        type: "p",
        text:
          "Fíjate en qué se cuenta: mensajes al día, a buzones personales, por dominio de envío. Un programa B2B que escribe a buzones de empresa puede estar hoy por debajo y pasarse en cuanto lance una campaña a una lista de consumidores.",
      },
      { type: "h2", text: "Qué se exige de verdad" },
      {
        type: "ul",
        items: [
          "SPF y DKIM en el dominio de envío, y que pasen los dos. No uno de los dos: ambos.",
          "Un registro DMARC publicado. La política puede ser p=none; no hace falta poner en cuarentena ni rechazar para cumplir, hace falta tener el registro.",
          "Alineación: el dominio del From: visible debe coincidir con el dominio de SPF o con el de DKIM. Es el requisito que más gente incumple creyendo que lo cumple, porque SPF y DKIM pueden estar en verde en un dominio que no es el que ve el destinatario.",
          "Baja en un clic en los mensajes de marketing y suscripción: la cabecera List-Unsubscribe-Post: List-Unsubscribe=One-Click junto a una cabecera List-Unsubscribe. Los transaccionales quedan fuera.",
          "TLS en la transmisión.",
          "DNS directo e inverso válidos, es decir, un registro PTR para tus IP de envío.",
        ],
      },
      { type: "h2", text: "Las cifras que lo deciden" },
      {
        type: "p",
        text:
          "Google publica una cifra clara: mantén la tasa de spam que muestra Postmaster Tools por debajo del 0,30 % y no la alcances nunca. Ese es el techo, no el objetivo.",
      },
      {
        type: "p",
        text:
          "Trabaja con el 0,10 %. La diferencia entre los dos es tu margen para un segmento malo, una lista comprada que alguien importó o un asunto que no funciona. Estar en el 0,25 % no es cumplir con holgura: es estar a una campaña de la sanción, con una métrica que llega con retraso.",
      },
      { type: "h2", text: "Cómo se ve el fallo" },
      {
        type: "p",
        text:
          "Microsoft es el ejemplo más claro del cambio, porque publicó los pasos. Desde el 5 de mayo de 2025, los emails de alto volumen que no cumplían iban a la carpeta de no deseado, una especie de periodo de gracia. Ahora los rechaza directamente, con un rebote concreto:",
      },
      {
        type: "quote",
        text:
          "550 5.7.515 Access denied, sending domain [domain] does not meet the required authentication level.",
      },
      {
        type: "p",
        text:
          "Ese es el cambio importante. Un mensaje en spam sigue existiendo y se puede encontrar. Un mensaje rechazado no llegó nunca, y nada en tu herramienta de envío parecerá un problema de contenido: verás que suben los rebotes en un proveedor mientras todo lo demás parece sano.",
      },
      { type: "h2", text: "El orden en que se rompen las cosas" },
      {
        type: "p",
        text: "Los requisitos se publican como una lista plana, pero no fallan así. En la práctica pasa esto:",
      },
      {
        type: "ol",
        items: [
          "Un proveedor empieza a rechazar. Suele ser Outlook, porque es el más tajante. Tus métricas globales apenas se mueven, porque ese proveedor es solo una parte de la lista.",
          "Suben los rebotes en esa parte, y el daño a la reputación viene después de los rebotes, no antes.",
          "Los transaccionales caen con ella si comparten dominio. Es lo caro: el cliente no reintenta un cambio de contraseña ni una confirmación de pedido, abre un ticket de soporte.",
          "Cuando las cifras globales son lo bastante malas como para investigar, ya estás recuperando la reputación en lugar de protegerla, y eso se mide en semanas.",
        ],
      },
      { type: "h2", text: "Qué hacer esta semana" },
      {
        type: "ul",
        items: [
          "Comprueba la alineación, no solo la autenticación. Envíate un mensaje y confirma que el dominio del From: coincide con el de SPF o DKIM. Ahí se esconde la mayoría de los fallos.",
          "Publica DMARC con p=none si no tienes nada. Cumple, es seguro y pone en marcha los informes que necesitarás antes de poder endurecerlo.",
          "Abre Google Postmaster Tools y mira tu tasa de spam real. Es gratis y es la cifra del propio proveedor, no la estimación de tu herramienta.",
          "Separa transaccional y marketing en subdominios distintos, para que un problema de reputación en marketing no se lleve por delante tus recibos.",
        ],
      },
      {
        type: "quote",
        text:
          "Nada de esto mejora una sola campaña. Todo esto decide si las campañas que ya tienes llegan.",
      },
    ],
  },
  "pre-send-qa-checklist": {
    title: "La lista de comprobación antes de enviar",
    subtitle:
      "Lo que merece la pena revisar antes de que salga una campaña, con especial atención a los fallos que nunca se ven en una vista previa.",
    category: "Operaciones de lifecycle",
    body: [
      {
        type: "p",
        text:
          "La mayoría de las listas de comprobación revisan lo que es fácil de ver: erratas, el asunto, si cargan las imágenes. Hay que mirarlo, pero casi nunca es lo que falla.",
      },
      {
        type: "p",
        text:
          "Los fallos que cuestan dinero solo le pasan a una parte de la audiencia: el segmento sin nombre, el idioma que nadie revisó, la persona cuya prueba terminó ayer. Una vista previa enseña una versión del email, casi siempre con tu propio perfil de prueba bien ordenado, y no te dice nada de los otros miles.",
      },
      {
        type: "p",
        text:
          "Esta es la lista que automaticé después de escribirla demasiadas veces. Está ordenada por lo caro que sale el fallo, no por lo fácil que es la comprobación.",
      },
      { type: "h2", text: "El texto en los casos límite" },
      {
        type: "ul",
        items: [
          "Ningún marcador sin sustituir en el resultado final. Los que sobreviven suelen estar dentro de bloques condicionales que nadie activó.",
          "Cada campo personalizado tiene un valor por defecto, y la frase se lee bien con él. \"Hola ,\" es el clásico, y ese espacio antes de la coma lo delata.",
          "Lee cada línea dinámica con el valor a cero. \"Te quedan 0 días\" es correcto gramaticalmente y pésimo comercialmente. Excluye a esa audiencia o escribe un texto para el cero.",
          "Vuelve a leerla sin valor, que es un caso distinto del cero y suele ser un error distinto.",
        ],
      },
      { type: "h2", text: "Personalización" },
      {
        type: "ul",
        items: [
          "Genera el email una vez con un perfil vacío a propósito: sin nombre, sin historial, sin atributos. Esta prueba sola detecta más que todas las demás de la lista.",
          "Cualquier condición que dependa de un valor necesita una salida definida para los valores que no previste, no solo para los que enumeraste.",
          "Confirma que los datos que llegan de un feed o de una fuente externa están ahí antes de que el email dependa de ellos, y que el email se entiende cuando faltan.",
        ],
      },
      { type: "h2", text: "Idiomas" },
      {
        type: "ul",
        items: [
          "Todos los textos existen en todos los idiomas a los que envías. Una traducción que falta suele salir en blanco, no como error.",
          "Todos los enlaces existen en todos los idiomas. Un texto traducido que lleva a una página en inglés pierde conversiones sin hacer ruido.",
          "Evita las condiciones por idioma dentro de la plantilla. Con más de un par de idiomas no hay quien lo revise, y las plataformas tienen una función de idiomas justo para eso.",
        ],
      },
      { type: "h2", text: "Enlaces" },
      {
        type: "ul",
        items: [
          "Ninguna URL provisional. Ni una. Un enlace que nadie sustituyó sale más a menudo de lo que se reconoce.",
          "Todas las URL llevan protocolo. Sin https://, el enlace se resuelve sobre el dominio de tu herramienta y da un 404.",
          "Parámetros de seguimiento en todos los enlaces, o en ninguno a propósito. Una campaña etiquetada a medias da una atribución que se discutirá todo el trimestre.",
        ],
      },
      { type: "h2", text: "Visualización" },
      {
        type: "ul",
        items: [
          "Texto alternativo en todas las imágenes. Es un requisito de accesibilidad y también lo primero que ve buena parte de tu audiencia, porque varios clientes de correo bloquean las imágenes por defecto.",
          "Ancho explícito en todas las imágenes. Sin él, Outlook las muestra a su tamaño real y se lleva la maquetación por delante.",
          "El ancho de contenido para el que se diseñó la plantilla, aplicado de verdad. Un diseño de 600 px que sale a pantalla completa parece roto en un ordenador.",
          "Al menos una media query, o una maquetación que de verdad no la necesite.",
          "Solo CSS compatible con email. Da igual lo que permita tu editor: decide el cliente de correo.",
        ],
      },
      { type: "h2", text: "La que casi todos se saltan" },
      {
        type: "p",
        text:
          "Compara el email con el diseño que se aprobó, no con la última versión que miraste. Las plantillas se desvían: se añade un campo durante el montaje, se duplica un bloque para una prueba y nadie lo quita. No se detecta porque todos los que revisan llevan una semana viéndolo.",
      },
      { type: "h2", text: "Automatiza la mitad aburrida" },
      {
        type: "p",
        text:
          "Cerca de dos tercios de esta lista son mecánicos: marcadores, traducciones que faltan, protocolos, textos alternativos, anchos de imagen, parámetros de seguimiento. Un script los revisa en menos de un segundo, siempre, sin cansarse a las seis de la tarde del día del lanzamiento.",
      },
      {
        type: "p",
        text:
          "Lo que queda es lo que necesita criterio: si el caso cero se lee bien, si la audiencia es la correcta, si el valor por defecto parece escrito por una persona. Ahí debe ir el tiempo de revisión, y es la parte que una lista puede recordar, pero no sustituir.",
      },
      {
        type: "quote",
        text: "Una vista previa te enseña una versión del email. Tu audiencia las recibe todas.",
      },
    ],
  },
  "self-improving-prompt": {
    title: "Un prompt que se mejora solo antes de ejecutarse",
    subtitle:
      "Un comando de Claude Code que convierte una petición de una línea en un encargo completo (rol experto, pasos, criterios de calidad) y te enseña el resultado antes de hacer nada. Un solo archivo Markdown que funciona en cualquier proyecto.",
    category: "Flujos con IA",
    body: [
      {
        type: "p",
        text:
          "La mayoría de las peticiones a un agente de IA ocupan una línea. \"Analiza esta web y dame conclusiones.\" \"Escribe un email a los clientes que no han pagado.\" El resultado es genérico porque la petición es genérica: no hay rol, ni definición de qué está bien, ni formato. El consejo habitual es aprender a escribir prompts. Lo más rápido es hacer que la herramienta escriba el encargo.",
      },
      {
        type: "p",
        text:
          "/improve-prompt es una skill para Claude Code: un archivo Markdown que se deja en una carpeta. Escribes tu petición después del comando. La reescribe como un prompt completo, te la enseña y solo la ejecuta cuando dices que sí.",
      },
      { type: "h2", text: "Qué hace" },
      {
        type: "ol",
        items: [
          "Lee tu petición y, si estás dentro de un proyecto, algo de contexto: el archivo de instrucciones del proyecto y los archivos que hayas nombrado. Tres lecturas como máximo; no se pone a explorar.",
          "Comprueba si hay ambigüedad. Si \"analiza esta web\" puede ser UX, SEO, textos o rendimiento, hace una pregunta con opciones. Si solo hay una lectura evidente, no pregunta.",
          "Reescribe la petición con una estructura fija: rol experto, objetivo, contexto, pasos, criterios de calidad, formato de salida y restricciones. En el mismo idioma en que escribiste.",
          "Enseña el resultado en un bloque de código, con una línea que explica el rol elegido, y pregunta: ejecutar, ajustar o solo copiar.",
          "Si lo ejecutas, usa el prompt mejorado, y antes carga una skill especializada si hay una que encaje con la tarea.",
        ],
      },
      { type: "h2", text: "Cómo queda" },
      { type: "p", text: "Lo que escribes:" },
      { type: "code", text: "/improve-prompt escribe un email a los clientes que no han pagado" },
      { type: "p", text: "Lo que devuelve, antes de ejecutar nada:" },
      {
        type: "code",
        text:
          "Actúa como responsable sénior de cobros y retención de clientes, con experiencia en comunicación B2B firme pero cordial.\n\nObjetivo: escribir un recordatorio de pago que consiga cobrar la factura sin dañar la relación.\n\nContexto: [empresa y sector], factura vencida hace [N días], [primer aviso / segundo aviso].\n\nPasos:\n1. Un asunto claro que nombre la factura y no suene a amenaza.\n2. Un recordatorio breve del importe, el número de factura y la fecha de vencimiento.\n3. Cómo pagar, y a quién escribir si ya está pagada o hay un desacuerdo.\n4. Un cierre cordial con una fecha límite concreta.\n\nCriterios de calidad:\n- Menos de 150 palabras.\n- Tono profesional, sin culpar y sin disculparse de más.\n- Una sola llamada a la acción.\n\nFormato de salida: asunto + cuerpo del email, en español.\n\nRestricciones: no ofrecer descuentos ni planes de pago salvo que el usuario lo pida.",
      },
      {
        type: "p",
        text:
          "Fíjate en los corchetes. La skill no se inventa el nombre de tu empresa ni cuánto lleva vencida la factura. Deja un hueco y te pide el dato en el paso de confirmación, que es también donde detectas un rol equivocado antes de gastar una ejecución.",
      },
      { type: "h2", text: "Las reglas que lo hacen funcionar" },
      {
        type: "ul",
        items: [
          "Siempre entrega un prompt. Nunca responde con una lista de preguntas: eso es lo que hace un agente sin la skill, y es el fallo que vino a corregir.",
          "Una pregunta como máximo, y solo si la respuesta cambia el rol experto o lo que se entrega. Que falte una URL no es una pregunta, es un hueco.",
          "Nada se ejecuta sin pasar por la confirmación.",
          "Si tu petición ya está bien escrita, lo dice y no cambia casi nada. Ordena las peticiones largas en lugar de hincharlas.",
          "Respeta tu idioma y tu intención. No añade requisitos que no pediste.",
        ],
      },
      { type: "h2", text: "Cómo instalarlo" },
      {
        type: "ol",
        items: [
          "Descarga el archivo de abajo.",
          "Guárdalo como ~/.claude/skills/improve-prompt/SKILL.md. El nombre de la carpeta tiene que coincidir.",
          "Abre una sesión nueva de Claude Code. Desde ese momento, el comando está disponible en todos tus proyectos.",
          "Escribe /improve-prompt seguido de tu petición.",
        ],
      },
      {
        type: "p",
        text:
          "El archivo sigue el formato abierto SKILL.md, así que sirve también en otros agentes que leen skills de una carpeta. En Codex, la ruta es ~/.agents/skills/improve-prompt/SKILL.md. Ábrelo en cualquier editor: es Markdown normal, y la gracia está en que puedes cambiar la estructura, las reglas o el ejemplo para adaptarlo a tu forma de trabajar.",
      },
      {
        type: "quote",
        text:
          "Una petición vaga no es un problema de prompts. Es que falta el encargo. Esto lo escribe y te deja leerlo antes.",
      },
    ],
  },
};

export const resourcesEs: Resource[] = resources.map((r) => ({ ...r, ...es[r.slug], language: "es" }));
