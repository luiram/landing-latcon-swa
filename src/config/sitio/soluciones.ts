/**
 * Contenido de las cuatro páginas de frente y /soluciones/drones (ADR 0008, fase 2; sin página /soluciones desde el 2026-11-14).
 * Sale del texto aprobado de los seis escalones, reordenado en cuatro frentes; lo nuevo quedó aprobado el 2026-11-13.
 * Solo en español hasta la fase de traducción (ADR 0004). Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import type { DatosTarjeta } from "@/components/piezas/Tarjeta";
import type { DatosPregunta } from "@/components/sections/PreguntasRespuestas";
import type { DatosImagen } from "@/components/ui/Imagen";
import type { NombreIcono } from "@/components/ui/Icono";
import { CTA_PRINCIPAL, RUTAS, type IdFrente } from "./mapa";
import { INICIO } from "./inicio";

export type PaginaFrente = {
  id: IdFrente;
  /** El título empieza por el nombre del frente y sigue con lo que se busca. */
  metadatos: { titulo: string; descripcion: string };
  /**
   * Regla 8: el titular va como "de X a Y"; el nombre del frente, como antetítulo. La imagen es propia de la
   * página (2026-12-13), distinta de la del home y el menú: una composición como la de drones (foto principal
   * con paneles y tres celdas, una por pieza de "Qué incluye"). Fotos de Unsplash y paneles de maqueta, hasta tener material propio.
   */
  hero: { titulo: string; bajada: string; imagen: DatosImagen };
  /**
   * "Las preguntas que nos hacen": dónde está el cliente y seis preguntas con respuesta. La quinta dice que el software
   * (apps, plataformas web, tableros) lo desarrolla LATCON y se transfiere (2026-12-13); las páginas web corporativas quedan fuera (ADR 0008, 2026-12-26). La sexta responde costo y cómo se empieza, sin cifras (ADR 0009, 2026-12-26).
   */
  preguntas: { texto: string; items: readonly DatosPregunta[] };
  /** Título de "Qué incluye": la promesa del frente (opción 3B, aprobada el 2026-11-15). */
  incluye: string;
  /** Las tres capacidades del home y tres piezas con las que se construyen. */
  tarjetas: readonly (DatosTarjeta & { icono: NombreIcono })[];
};

const INFORMACION: PaginaFrente = {
  id: "informacion",
  metadatos: {
    titulo: "Información y visibilidad: datos conectados y tableros",
    descripcion:
      "Sensores, captura sin señal, drones y tus sistemas conectados en un solo lugar, con tableros en tiempo real y alertas antes de que el problema sea visible.",
  },
  hero: {
    titulo: "Del dato disperso a la decisión oportuna",
    bajada:
      "Reunimos en una sola fuente la información de toda tu operación, para que decidas con datos completos y actuales, no con el reporte de la semana pasada.",
    imagen: { src: "/solutions/informacion_composicion.webp", alt: "Vista aérea de una operación con sus puntos de datos y un tablero en vivo; fuentes integradas en una sola, una estación de clima en línea y captura móvil sin señal" },
  },
  preguntas: {
    texto:
      "El dato existe y está capturado, pero vive en varios sistemas y consolidarlo es trabajo de alguien todas las semanas. O todavía nace en un cuaderno, en un WhatsApp o en la cabeza de alguien, y todo lo que viene después hereda ese vacío.",
    items: [
      {
        pregunta: "¿Por qué los reportes llegan tarde?",
        respuesta:
          "Porque el dato vive en varios sistemas y alguien tiene que consolidarlo a mano. Conectamos esas fuentes en un solo lugar, sin consolidación manual.",
      },
      {
        pregunta: "¿Qué pasa si en campo no hay señal?",
        respuesta:
          "La captura móvil guarda el registro en el dispositivo y lo sube cuando vuelve la conexión. Nunca se bloquea por falta de red.",
      },
      {
        pregunta: "¿Tengo que cambiar los sistemas que ya uso?",
        respuesta:
          "No. Partimos de lo que ya usas y conectamos tu ERP, tus apps, formularios y mensajería en un solo flujo de información. Solo te proponemos reemplazar algo si el diagnóstico muestra que frena la operación.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta:
          "El dato deja de depender de que alguien se acuerde de anotarlo. Menos tiempo esperando datos; decisiones que llegan cuando todavía sirven para actuar.",
      },
      {
        pregunta: "¿Ustedes desarrollan el software o solo lo recomiendan?",
        respuesta:
          "Lo desarrollamos nosotros: apps móviles que capturan sin señal, plataformas web, tableros e integraciones con lo que ya usas. Lo que construimos se te transfiere, sin dependencia del proveedor.",
      },
      {
        pregunta: "¿Cuánto cuesta y cómo empezamos?",
        respuesta:
          "Depende del alcance: cuántas fuentes de información, sedes y usuarios, y qué parte desarrollamos a la medida. Empezamos con el diagnóstico gratuito y, con lo que veamos, te proponemos una primera etapa con alcance, entregables y valor definidos, para que veas resultados antes de crecer.",
      },
    ],
  },
  incluye: "Tus datos conectados, organizados y a la vista",
  tarjetas: [
    { icono: "integracion", titulo: "Integración de fuentes de información", texto: "Tus fuentes de datos conectadas en un solo lugar, sin consolidación manual." },
    {
      icono: "datos",
      titulo: "Consolidación y organización de datos",
      texto: "Los datos de varios sistemas organizados en un solo lugar, para que todas las áreas trabajen con el mismo número.",
    },
    {
      icono: "tablero",
      titulo: "Visualización para una visión más completa y oportuna",
      texto: "Tableros operativos actualizados en tiempo real y alertas que llegan antes de que el problema sea visible.",
    },
    { icono: "sensor", titulo: "Sensores y actuadores", texto: "Condiciones medidas en continuo, sin que nadie tenga que ir a mirar." },
    { icono: "celular", titulo: "Captura móvil sin señal", texto: "El registro se guarda en el dispositivo y sube cuando vuelve la conexión." },
    {
      icono: "mapa",
      titulo: "Drones",
      texto: "Levantamiento aéreo de información que a pie tomaría días.",
      enlace: { etiqueta: "Ver la línea de drones →", ruta: RUTAS.drones },
    },
  ],
};

const SEGUIMIENTO: PaginaFrente = {
  id: "seguimiento",
  metadatos: {
    titulo: "Seguimiento y control: trazabilidad y flujos automáticos",
    descripcion:
      "Cada actividad registrada con responsable, hora y evidencia, y procesos manuales convertidos en flujos automáticos, validados y trazables.",
  },
  hero: {
    titulo: "De la palabra a la evidencia",
    bajada:
      "Cada actividad queda registrada con su responsable, su hora y su evidencia. Tienes el control de la operación sin perseguir reportes ni depender de la memoria de nadie.",
    imagen: { src: "/solutions/seguimiento_composicion.webp", alt: "Persona fotografiando el cultivo con su celular y el registro de la actividad con responsable, hora, ubicación y fotos; un agente que registra desde el chat, riego que se activa solo y una orden de trabajo con sus pasos" },
  },
  preguntas: {
    texto: "Ya ves lo que pasa. El problema es que entre verlo y que algo cambie hay tres personas, dos correos y un archivo.",
    items: [
      {
        pregunta: "¿Cómo sé quién hizo qué y cuándo?",
        respuesta:
          "Cada actividad queda registrada con su responsable, la hora y la evidencia. Sin trazabilidad centralizada, es difícil saberlo hasta que el error ya tiene consecuencias.",
      },
      {
        pregunta: "¿Sirve para certificación y auditorías?",
        respuesta: "Sí: cada labor queda registrada con su evidencia, lista para mostrarla en una certificación o una auditoría.",
      },
      {
        pregunta: "¿Se puede automatizar un proceso que todavía no está claro?",
        respuesta: "No. No se automatiza un proceso que todavía no se entiende: primero hay que verlo.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta:
          "Cada persona reporta desde el celular o el chat que ya usa, y deja de armar reportes a mano. Lo que se hizo queda registrado y a la vista de quien lo necesita.",
      },
      {
        pregunta: "¿Ustedes desarrollan el software o solo lo recomiendan?",
        respuesta:
          "Lo desarrollamos nosotros: apps de registro en campo, plataformas web de seguimiento, flujos automáticos e integraciones con tu ERP y tu mensajería. Lo que construimos se te transfiere, sin dependencia del proveedor.",
      },
      {
        pregunta: "¿Cuánto cuesta y cómo empezamos?",
        respuesta:
          "Depende del alcance: cuántas fuentes de información, sedes y usuarios, y qué parte desarrollamos a la medida. Empezamos con el diagnóstico gratuito y, con lo que veamos, te proponemos una primera etapa con alcance, entregables y valor definidos, para que veas resultados antes de crecer.",
      },
    ],
  },
  incluye: "Cada actividad registrada, verificada y con responsable",
  tarjetas: [
    { icono: "flujo", titulo: "Seguimiento de procesos y compromisos", texto: "Procesos manuales convertidos en flujos automáticos, validados y trazables." },
    { icono: "verificacion", titulo: "Registro y trazabilidad de actividades", texto: "Qué pasó, quién lo hizo y cuándo, en un solo registro." },
    { icono: "evidencia", titulo: "Verificación de información y evidencias", texto: "Ubicación y evidencia fotográfica asociadas a cada registro." },
    { icono: "integracion", titulo: "Integración de sistemas", texto: "ERP, apps, formularios y mensajería integrados en un solo flujo de información." },
    {
      icono: "actividad",
      titulo: "Automatización de equipos y labores",
      texto: "Riego, ventilación, clima e iluminación que se ajustan según lo medido y los rangos que define tu equipo técnico.",
    },
    {
      icono: "whatsapp",
      titulo: "Agentes de IA, también en WhatsApp",
      texto: "Tu equipo reporta y consulta desde el chat que ya usa: el agente registra cada actividad con su responsable y su evidencia, y responde con la información del negocio.",
    },
  ],
};

const ANALITICA: PaginaFrente = {
  id: "analitica",
  metadatos: {
    titulo: "Analítica e inteligencia: modelos predictivos e IA",
    descripcion:
      "Modelos predictivos, visión artificial y agentes de IA con límites definidos, para decidir con lo que viene y no con lo que pasó.",
  },
  hero: {
    titulo: "Del informe de ayer a la alerta de mañana",
    bajada:
      "Modelos que anticipan fallas, pérdidas y desvíos con tiempo para corregirlos. Tu equipo decide antes de que el problema cueste, no después.",
    imagen: { src: "/solutions/analitica_composicion.webp", alt: "Planta industrial de noche con un pronóstico y una anomalía detectada; conteo de frutos por visión por computador, una alerta anticipada de falla y una consulta en lenguaje natural" },
  },
  preguntas: {
    texto: "Los tableros ya explican bien el mes anterior. Lo que falta es enterarse antes, no después.",
    items: [
      {
        pregunta: "¿Necesito datos históricos para empezar?",
        respuesta:
          "Sí. Un modelo sin datos acumulados es una opinión con matemáticas. Si todavía no los tienes, el camino empieza en Información y visibilidad.",
      },
      {
        pregunta: "¿Puedo preguntarle a la operación sin abrir un tablero?",
        respuesta: "Sí: preguntas en lenguaje natural y recibes la respuesta, sin buscar en un tablero ni pedirle un reporte a nadie.",
      },
      {
        pregunta: "¿Quién controla lo que decide la IA?",
        respuesta: "Tú. Qué decide solo, qué requiere aprobación humana y qué queda registrado se define contigo antes de encender nada.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta: "Decisiones basadas en lo que viene, no en lo que ya pasó. Problemas detectados antes de que tengan costo visible.",
      },
      {
        pregunta: "¿Ustedes desarrollan el software o solo lo recomiendan?",
        respuesta:
          "Lo desarrollamos nosotros: los modelos, los agentes de IA y las plataformas web y apps donde tu equipo los consulta. Lo que construimos se te transfiere, sin dependencia del proveedor.",
      },
      {
        pregunta: "¿Cuánto cuesta y cómo empezamos?",
        respuesta:
          "Depende del alcance: cuántas fuentes de información, sedes y usuarios, y qué parte desarrollamos a la medida. Empezamos con el diagnóstico gratuito y, con lo que veamos, te proponemos una primera etapa con alcance, entregables y valor definidos, para que veas resultados antes de crecer.",
      },
    ],
  },
  incluye: "Tendencias, alertas y respuestas antes de que las pidas",
  tarjetas: [
    { icono: "tendencia", titulo: "Análisis de información y tendencias", texto: "Modelos predictivos para demanda, inventario y cuellos de botella." },
    {
      icono: "analisis",
      titulo: "Identificación de comportamientos y oportunidades",
      texto: "Sistemas que aprenden del comportamiento de tu operación y mejoran sus recomendaciones con el tiempo.",
    },
    { icono: "alerta", titulo: "Detección de alertas y anticipación de riesgos", texto: "Alertas por desviación y detección de anomalías sobre el histórico acumulado." },
    { icono: "vision", titulo: "Visión por computador", texto: "Análisis visual automatizado para operaciones donde el ojo humano no escala." },
    { icono: "conversacion", titulo: "Consultas en lenguaje natural", texto: "Preguntar sobre la operación y recibir la respuesta, sin pedirle un reporte a nadie." },
    {
      icono: "agente",
      titulo: "Agentes que resuelven dentro de tus reglas",
      texto: "El agente detecta la situación y ejecuta la acción que definiste con nosotros; lo que sale de esas reglas pasa a una persona para que lo apruebe.",
    },
  ],
};

const GESTION: PaginaFrente = {
  id: "gestion",
  metadatos: {
    titulo: "Gestión y mejora: diseño de indicadores de gestión",
    descripcion:
      "Despliegue de objetivos, diseño de indicadores y una rutina de gestión que produce acciones. Decidir qué vale la pena medir.",
  },
  hero: {
    titulo: "Del plan en el papel al plan en marcha",
    bajada: "Pocos indicadores, conectados a tu estrategia, que te muestran a tiempo dónde se desvía el resultado y quién debe actuar.",
    imagen: { src: "/solutions/gestion_composicion.webp", alt: "Equipo directivo revisando los indicadores del mes frente a su meta; un objetivo desglosado en indicadores, el indicador por bloque y un plan de acción con responsables" },
  },
  preguntas: {
    texto:
      "Hay objetivos definidos, hay reuniones de seguimiento, y aun así nadie sabe con certeza si el mes va bien. Cada área lleva sus propios números y ninguno se puede comparar con el otro.",
    items: [
      {
        pregunta: "¿Por dónde empiezo si no sé qué medir?",
        respuesta: "Por las decisiones que más pesan hoy. Partimos de lo que tienes que decidir cada semana y de ahí sale qué medir, no al revés.",
      },
      { pregunta: "¿Cuántos indicadores necesito?", respuesta: "Pocos y comparables, no un catálogo: qué medir, con qué meta y con qué frecuencia." },
      {
        pregunta: "¿En qué se diferencia de una consultoría tradicional?",
        respuesta:
          "Una consultoría entrega el documento con los indicadores y se va. Nosotros también conseguimos el dato, armamos el tablero y sostenemos la rutina: ahí es donde el tablero suele morir.",
      },
      {
        pregunta: "¿Cómo se sostiene en el tiempo?",
        respuesta: "Con una rutina de gestión en el nivel operativo, para que el indicador se mire, se discuta y produzca una acción.",
      },
      {
        pregunta: "¿Ustedes desarrollan el software o solo lo recomiendan?",
        respuesta:
          "Lo desarrollamos nosotros: los tableros de indicadores, la plataforma web donde se siguen las acciones y las apps con que cada área reporta. Lo que construimos se te transfiere, sin dependencia del proveedor.",
      },
      {
        pregunta: "¿Cuánto cuesta y cómo empezamos?",
        respuesta:
          "Depende del alcance: cuántas fuentes de información, sedes y usuarios, y qué parte desarrollamos a la medida. Empezamos con el diagnóstico gratuito y, con lo que veamos, te proponemos una primera etapa con alcance, entregables y valor definidos, para que veas resultados antes de crecer.",
      },
    ],
  },
  incluye: "Pocos indicadores, comparables y conectados a la acción",
  tarjetas: [
    { icono: "objetivo", titulo: "Conexión entre objetivos e indicadores", texto: "De la estrategia declarada a lo que cada área hace el lunes." },
    { icono: "grafica", titulo: "Análisis de resultados y desviaciones", texto: "Indicadores comparables mes contra mes y año contra año, calculados solos." },
    {
      icono: "verificacion",
      titulo: "Gestión de decisiones y acciones de mejora",
      texto: "Una rutina de gestión en la que el indicador se mira, se discute y produce una acción.",
    },
    { icono: "meta", titulo: "Diseño de indicadores", texto: "Qué medir, con qué meta y con qué frecuencia. Pocos y comparables." },
    { icono: "unidad", titulo: "Indicadores por unidad real", texto: "Por lote, parcela, productor, galpón o bloque, no promedios de finca." },
    { icono: "equipo", titulo: "Acompañamiento directivo", texto: "Seguimiento por resultados con los equipos que deciden." },
  ],
};

/** En el orden de los frentes del home. */
export const FRENTES_PAGINAS: readonly PaginaFrente[] = [INFORMACION, SEGUIMIENTO, ANALITICA, GESTION];

export function paginaFrente(id: IdFrente): PaginaFrente {
  return FRENTES_PAGINAS.find((p) => p.id === id)!;
}

/** Textos comunes a las cuatro páginas de frente (F2D). */
export const COMUN_FRENTE = {
  preguntas: { antetitulo: "Dónde estás", titulo: "Las preguntas que nos hacen" },
  incluye: { antetitulo: "Qué incluye" },
  cierre: { titulo: INICIO.cierre.titulo, texto: INICIO.cierre.texto, cta: CTA_PRINCIPAL },
};

/**
 * /soluciones/drones. Se nombra la marca DJI, sin modelos (ADR 0008, 2026-12-26: los modelos se reservan para la propuesta, ADR 0009).
 * Sin pulverización ni aspersión: exige explotador UAS certificado (RAC 100) y requisitos del ICA
 * que LATCON no tiene hoy (docs/consulta-legal.md tema 9, ADR 0007).
 */
export const DRONES = {
  ruta: RUTAS.drones,
  metadatos: {
    titulo: "Drones agrícolas DJI: monitoreo multiespectral y mapeo",
    descripcion:
      "Monitoreo RGB y multiespectral, levantamiento y mapeo del lote, posicionamiento RTK y la captura del dron integrada con analítica para decidir en campo.",
  },
  hero: {
    antetitulo: "Drones · con equipos DJI",
    titulo: "Del recorrido a pie a la vista completa del lote",
    bajada:
      "Monitoreo multiespectral y mapeo que te muestran el estado de cada zona del cultivo, para concentrar los recursos donde rinden y actuar antes de que el problema avance.",
    cta: CTA_PRINCIPAL,
    imagen: { src: "/verticals/agroindustria_gestion_campo.webp", alt: "Dron sobre un cultivo, mapa de parcelas en una tableta, conteo de frutos e índice de vegetación" },
  },
  /** "Dónde estás", como en los frentes (2026-12-13). Aquí entra el posicionamiento del brief (§3). */
  preguntas: {
    texto:
      "Recorrer el lote a pie toma días y siempre quedan zonas sin ver. Cuando el problema se nota desde el camino, ya avanzó, y lo que se observa en cada visita queda en notas y fotos sueltas que no se pueden comparar de una visita a la siguiente.",
    items: [
      {
        pregunta: "¿Qué veo con un dron que no vea recorriendo el lote?",
        respuesta:
          "El lote entero en una sola salida, no solo lo que alcanzas a caminar. Las imágenes multiespectrales muestran diferencias de vigor entre zonas que a simple vista no se distinguen y te dicen a dónde ir primero.",
      },
      {
        pregunta: "¿Solo me venden el equipo?",
        respuesta:
          "No. Combinamos equipo, configuración, capacitación, datos y acompañamiento, y definimos la solución según tu cultivo, tu operación y tus objetivos. Trabajamos con equipos DJI.",
      },
      {
        pregunta: "¿Qué pasa con las imágenes después del vuelo?",
        respuesta:
          "Se procesan y se convierten en mapas del lote que puedes comparar de una visita a la siguiente, integrados con el resto de la información de tu operación.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta:
          "Menos tiempo recorriendo sin saber a dónde ir y más tiempo actuando donde hace falta. Cada vuelo queda registrado y georreferenciado, listo para comparar con el anterior.",
      },
      {
        pregunta: "¿Cuánto cuesta y cómo empezamos?",
        respuesta:
          "Depende del área, el cultivo, la frecuencia de vuelo y si incluye equipo, capacitación o análisis. Empezamos con el diagnóstico gratuito y, con lo que veamos, te proponemos una primera etapa con alcance, entregables y valor definidos, para que veas resultados antes de crecer.",
      },
    ],
  },
  /** "Qué incluye", en 6 tarjetas como los frentes: los frentes del brief (§2), sin pulverización, y su forma de trabajo (§3 y §4). */
  incluye: "Del vuelo al mapa, y del mapa a la decisión",
  tarjetas: [
    {
      icono: "cultivo",
      titulo: "Monitoreo RGB y multiespectral",
      texto: "Captura de información del cultivo para seguimiento, análisis y toma de decisiones agrícolas.",
    },
    {
      icono: "mapa",
      titulo: "Levantamiento y mapeo",
      texto: "Mapas y modelos del lote para medir áreas, planear labores y comparar el cultivo de una visita a la siguiente.",
    },
    {
      icono: "objetivo",
      titulo: "Posicionamiento de alta precisión",
      texto: "Tecnología RTK para operaciones que requieren precisión, repetibilidad y control de la información geoespacial.",
    },
    {
      icono: "analisis",
      titulo: "Datos que se convierten en decisiones",
      texto: "La captura en campo integrada con procesamiento, almacenamiento, analítica e inteligencia artificial.",
    },
    {
      icono: "equipo",
      titulo: "Configuración y capacitación",
      texto: "Equipos DJI configurados según tu cultivo y tu operación, y capacitación para tu equipo.",
    },
    {
      icono: "verificacion",
      titulo: "Acompañamiento en campo",
      texto: "Probamos y ajustamos la solución en condiciones reales y te acompañamos en la puesta en operación.",
    },
  ] satisfies PaginaFrente["tarjetas"],
  cierre: {
    titulo: "¿Quieres conocer qué solución con drones puede aplicarse a tu operación?",
    texto: "Hablemos de tu proyecto.",
    cta: CTA_PRINCIPAL,
  },
};
