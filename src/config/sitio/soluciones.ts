/**
 * Contenido de /soluciones, las cuatro páginas de frente y /soluciones/drones (ADR 0008, fase 2).
 * Sale del texto aprobado de los seis escalones, reordenado en cuatro frentes; lo nuevo quedó aprobado el 2026-11-13.
 * Solo en español hasta la fase de traducción (ADR 0004). Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import type { DatosTarjeta } from "@/components/piezas/Tarjeta";
import type { DatosPregunta } from "@/components/sections/PreguntasRespuestas";
import type { NombreIcono } from "@/components/ui/Icono";
import { CTA_PRINCIPAL, FRENTES, RUTAS, frente, type IdFrente } from "./mapa";
import { INICIO } from "./inicio";

export type PaginaFrente = {
  id: IdFrente;
  /** El título empieza por el nombre del frente y sigue con lo que se busca. */
  metadatos: { titulo: string; descripcion: string };
  /** Regla 8: el titular va como "de X a Y"; el nombre del frente, como antetítulo. */
  hero: { titulo: string; bajada: string };
  /** "Las preguntas que nos hacen": dónde está el cliente y cuatro preguntas con respuesta. */
  preguntas: { texto: string; items: readonly DatosPregunta[] };
  /** Las tres capacidades del home y tres piezas con las que se construyen. */
  tarjetas: readonly (DatosTarjeta & { icono: NombreIcono })[];
  /** "Otros frentes": a dónde sigue el cliente. */
  otros: { titulo: string; texto: string };
};

const INFORMACION: PaginaFrente = {
  id: "informacion",
  metadatos: {
    titulo: "Información y visibilidad: datos conectados y tableros",
    descripcion:
      "Sensores, captura sin señal, drones y tus sistemas conectados en un solo lugar, con tableros en tiempo real y alertas antes de que el problema sea visible.",
  },
  hero: {
    titulo: "Del reporte que llega tarde a la señal que llega a tiempo",
    bajada:
      "Tu operación genera datos en múltiples sistemas. Los conectamos, los organizamos y los convertimos en señales claras para que tu equipo actúe.",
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
        /** Pendiente de la dirección: confirmar si se puede prometer "no necesariamente" (ADR 0008). */
        respuesta: "Integramos ERP, apps, formularios y mensajería en un solo flujo de información.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta:
          "El dato deja de depender de que alguien se acuerde de anotarlo. Menos tiempo esperando datos; decisiones que llegan cuando todavía sirven para actuar.",
      },
    ],
  },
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
  otros: {
    titulo: "Lo que sigue cuando el dato ya llega",
    texto: "Ver lo que pasa es necesario, pero sigue exigiendo que alguien mire y actúe.",
  },
};

const SEGUIMIENTO: PaginaFrente = {
  id: "seguimiento",
  metadatos: {
    titulo: "Seguimiento y control: trazabilidad y flujos automáticos",
    descripcion:
      "Cada actividad registrada con responsable, hora y evidencia, y procesos manuales convertidos en flujos automáticos, validados y trazables.",
  },
  hero: {
    titulo: "Del mensaje suelto a la actividad registrada: quién hizo qué, cuándo y con qué evidencia",
    bajada:
      "Cada proceso manual es un punto de fallo. Identificamos cuáles frenan tu operación y los convertimos en flujos automáticos, trazables y confiables.",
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
        respuesta: "Sí: la trazabilidad de cada labor queda lista para certificación y cumplimiento.",
      },
      {
        pregunta: "¿Se puede automatizar un proceso que todavía no está claro?",
        respuesta: "No. No se automatiza un proceso que todavía no se entiende: primero hay que verlo.",
      },
      {
        pregunta: "¿Qué cambia para mi equipo?",
        respuesta:
          "Operación que fluye sin cuellos de botella, con trazabilidad completa y capacidad de crecer sin agregar complejidad.",
      },
    ],
  },
  tarjetas: [
    { icono: "flujo", titulo: "Seguimiento de procesos y compromisos", texto: "Procesos manuales convertidos en flujos automáticos, validados y trazables." },
    { icono: "verificacion", titulo: "Registro y trazabilidad de actividades", texto: "Qué pasó, quién lo hizo y cuándo, en un solo registro." },
    { icono: "evidencia", titulo: "Verificación de información y evidencias", texto: "Ubicación y evidencia fotográfica asociadas a cada registro." },
    { icono: "integracion", titulo: "Integración de sistemas", texto: "ERP, apps, formularios y mensajería integrados en un solo flujo de información." },
    { icono: "actividad", titulo: "Labores que se ejecutan solas", texto: "Riego y labores que se ejecutan según la condición medida." },
    {
      icono: "whatsapp",
      titulo: "Agentes de IA, también en WhatsApp",
      /** Pendiente de la dirección: confirmar que así funcionan los agentes en WhatsApp (ADR 0008). */
      texto: "Tu equipo reporta y consulta desde el chat que ya usa, y el agente registra cada actividad con su responsable y su evidencia.",
    },
  ],
  otros: {
    titulo: "Lo que sigue cuando el proceso ya corre",
    texto: "El proceso ya corre solo, pero sigue reaccionando a lo que ya ocurrió.",
  },
};

const ANALITICA: PaginaFrente = {
  id: "analitica",
  metadatos: {
    titulo: "Analítica e inteligencia: modelos predictivos y agentes de IA",
    descripcion:
      "Modelos predictivos, visión artificial y agentes de IA con límites definidos, para decidir con lo que viene y no con lo que pasó.",
  },
  hero: {
    titulo: "De explicar lo que pasó a saber lo que viene",
    bajada:
      "Tu equipo ya toma decisiones todos los días. La diferencia es si las toma con datos del pasado o con modelos que ven lo que viene — antes de que sea urgente.",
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
    ],
  },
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
      titulo: "Agentes que cierran el caso",
      texto: "El sistema detecta la situación, decide qué hacer, lo ejecuta y cierra el caso, con límites definidos contigo.",
    },
  ],
  otros: {
    titulo: "Lo que sostiene a la analítica",
    texto: "Un sistema no puede resolver solo lo que todavía no sabe predecir, ni predecir sin datos acumulados.",
  },
};

const GESTION: PaginaFrente = {
  id: "gestion",
  metadatos: {
    titulo: "Gestión y mejora: diseño de indicadores de gestión",
    descripcion:
      "Despliegue de objetivos, diseño de indicadores y una rutina de gestión que produce acciones. Decidir qué vale la pena medir.",
  },
  hero: {
    titulo: "De la estrategia en el papel al indicador que alguien mira el lunes",
    bajada: "El indicador deja de ser un número que se reporta y pasa a ser un número que cambia decisiones.",
  },
  preguntas: {
    texto:
      "Hay objetivos definidos, hay reuniones de seguimiento, y aun así nadie sabe con certeza si el mes va bien. Cada área lleva sus propios números y ninguno se puede comparar con el otro.",
    items: [
      {
        pregunta: "¿Por dónde empiezo si no sé qué medir?",
        respuesta: "Por aquí. Para arrancar basta el diagnóstico: revisamos cómo fluye tu operación y te decimos por dónde empezar.",
      },
      { pregunta: "¿Cuántos indicadores necesito?", respuesta: "Pocos y comparables, no un catálogo: qué medir, con qué meta y con qué frecuencia." },
      {
        pregunta: "¿En qué se diferencia de una consultoría?",
        respuesta:
          "Una consultoría entrega el documento con los indicadores y se va. Nosotros también conseguimos el dato, armamos el tablero y sostenemos la rutina: ahí es donde el tablero suele morir.",
      },
      {
        pregunta: "¿Cómo se sostiene en el tiempo?",
        respuesta: "Con una rutina de gestión en el nivel operativo (RPPA), para que el indicador se mire, se discuta y produzca una acción.",
      },
    ],
  },
  tarjetas: [
    { icono: "objetivo", titulo: "Conexión entre objetivos e indicadores", texto: "De la estrategia declarada a lo que cada área hace el lunes." },
    { icono: "grafica", titulo: "Análisis de resultados y desviaciones", texto: "Indicadores comparables mes contra mes y año contra año, calculados solos." },
    {
      icono: "verificacion",
      titulo: "Gestión de decisiones y acciones de mejora",
      texto: "La rutina de gestión (RPPA): el indicador se mira, se discute y produce una acción.",
    },
    { icono: "meta", titulo: "Diseño de indicadores", texto: "Qué medir, con qué meta y con qué frecuencia. Pocos y comparables." },
    { icono: "unidad", titulo: "Indicadores por unidad real", texto: "Por lote, parcela, productor, galpón o bloque, no promedios de finca." },
    { icono: "equipo", titulo: "Acompañamiento directivo", texto: "Seguimiento por resultados con los equipos que deciden." },
  ],
  otros: {
    titulo: "Lo que sigue cuando ya sabes qué medir",
    texto: "Definido el indicador, hay que conseguir el dato que lo alimenta.",
  },
};

/** En el orden de los frentes del home. */
export const FRENTES_PAGINAS: readonly PaginaFrente[] = [INFORMACION, SEGUIMIENTO, ANALITICA, GESTION];

export function paginaFrente(id: IdFrente): PaginaFrente {
  return FRENTES_PAGINAS.find((p) => p.id === id)!;
}

/** Los otros tres frentes, como enlaces con ícono (sección "Otros frentes"). */
export function otrosFrentes(id: IdFrente) {
  return FRENTES.filter((f) => f.id !== id).map((f) => ({ titulo: f.nombre, texto: f.frase, icono: f.icono, ruta: f.ruta }));
}

/** Textos comunes a las cuatro páginas de frente (F2D). */
export const COMUN_FRENTE = {
  preguntas: { antetitulo: "Dónde estás", titulo: "Las preguntas que nos hacen" },
  construimos: { titulo: "Lo que construimos en este frente" },
  /** Banda oscura hacia el método del home. */
  metodo: {
    antetitulo: INICIO.metodo.encabezado.antetitulo,
    titulo: INICIO.metodo.encabezado.titulo,
    texto: INICIO.metodo.encabezado.bajada,
    cta: { etiqueta: "Ver el método", ruta: RUTAS.metodo },
    destacado: INICIO.pausa.frase,
  },
  otros: { antetitulo: "Otros frentes", cta: { etiqueta: "Ver todas las soluciones", ruta: RUTAS.soluciones } },
  cierre: { titulo: INICIO.cierre.titulo, texto: INICIO.cierre.texto, cta: CTA_PRINCIPAL },
};

/** /soluciones (F6A): cada frente con su foto y sus tres capacidades; después, drones y lo que construimos. */
export const SOLUCIONES_OVERVIEW = {
  ruta: RUTAS.soluciones,
  metadatos: {
    titulo: "Soluciones: información, seguimiento, analítica y gestión",
    descripcion:
      "Cuatro frentes para fortalecer la gestión de tu operación: datos conectados, trazabilidad, analítica e IA, e indicadores que producen acciones.",
  },
  hero: {
    antetitulo: INICIO.soluciones.encabezado.antetitulo,
    titulo: INICIO.soluciones.encabezado.titulo,
    bajada: INICIO.soluciones.encabezado.bajada,
    cta: CTA_PRINCIPAL,
    icono: "objetivo" as NombreIcono,
  },
  filas: FRENTES_PAGINAS.map((p) => {
    const f = frente(p.id);
    return {
      titulo: f.nombre,
      subtitulo: p.hero.titulo,
      imagen: { src: f.imagen, alt: "" },
      detalle: p.tarjetas.slice(0, 3).map(({ titulo, texto, icono }) => ({ titulo, texto, icono })),
      enlace: { etiqueta: `Ver ${f.nombre} →`, ruta: f.ruta },
    };
  }),
  extra: {
    tarjetas: [
      {
        titulo: "Drones",
        texto: "Monitoreo multiespectral, mapeo y alta precisión con equipos DJI.",
        imagen: { src: "/verticals/agroindustria_gestion_campo.webp", alt: "" },
        enlace: { etiqueta: "Ver la línea de drones →", ruta: RUTAS.drones },
      },
      {
        titulo: "Lo que construimos",
        texto: "Lo que construimos se te transfiere. Sin dependencia del proveedor.",
        imagen: { src: "/solutions/automatizacion_integracion.webp", alt: "" },
        enlace: { etiqueta: "Ver lo que construimos →", ruta: RUTAS.desarrollo },
      },
    ],
  },
  cierre: COMUN_FRENTE.cierre,
};

/**
 * /soluciones/drones. Se nombra la marca DJI (ADR 0008); los modelos, solo cuando la dirección confirme cuáles usa.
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
    titulo: "Del recorrido a pie a la información de todo el lote",
    bajada:
      "Integramos drones, sensores, datos y analítica para ayudar a productores y organizaciones agrícolas a mejorar la eficiencia de sus operaciones y tomar mejores decisiones en campo.",
    cta: CTA_PRINCIPAL,
    imagen: { src: "/verticals/agroindustria_gestion_campo.webp", alt: "Dron sobre un cultivo, mapa de parcelas en una tableta, conteo de frutos e índice de vegetación" },
  },
  posicionamiento: [
    {
      titulo: "No vendemos solamente drones. Diseñamos soluciones para el campo.",
      texto:
        "Nuestro enfoque combina equipo, configuración, capacitación, datos, tecnología y acompañamiento. La solución se define según las características del cultivo, la operación y los objetivos del cliente. Trabajamos con equipos DJI.",
      /** Ilustrativa. Sin material oficial del fabricante (brief §6). */
      imagen: {
        src: "/solutions/analitica_avanzada_machine_learning.webp",
        alt: "Equipo revisando en una pantalla la información capturada",
      },
    },
  ],
  frentes: {
    encabezado: { titulo: "Qué construimos" },
    tarjetas: [
      {
        titulo: "Monitoreo y análisis",
        texto: "Captura de información RGB y multiespectral para seguimiento, análisis y toma de decisiones agrícolas.",
      },
      {
        titulo: "Posicionamiento de alta precisión",
        texto: "Tecnología RTK para operaciones que requieren precisión, repetibilidad y control de información geoespacial.",
      },
      {
        titulo: "Levantamiento y mapeo",
        texto: "Mapas y modelos del lote para medir áreas, planear labores y comparar el cultivo de una visita a la siguiente.",
      },
      {
        titulo: "Datos que se convierten en decisiones",
        texto: "Integración de la captura en campo con procesamiento, almacenamiento, analítica e inteligencia artificial.",
      },
    ],
  },
  comoTrabajamos: {
    encabezado: { titulo: "Cómo trabajamos" },
    pasos: [
      { titulo: "Entendemos el contexto", texto: "Conocemos el cultivo, la operación y la necesidad." },
      { titulo: "Diseñamos la solución", texto: "Definimos la tecnología y la configuración adecuadas." },
      { titulo: "Construimos por etapas", texto: "Probamos y ajustamos la solución en condiciones reales." },
      { titulo: "Implementamos y ajustamos", texto: "Acompañamos la puesta en operación y la evolución de la solución." },
    ],
    /** Mismas etapas que el método del home (ADR 0008). */
    enlace: { etiqueta: "Ver el método de trabajo →", ruta: RUTAS.metodo },
  },
  /** Reemplaza "Antes y después" (ADR 0008). */
  otros: {
    encabezado: { antetitulo: "Otros frentes", titulo: "El dron es una forma de capturar el dato" },
    texto: "Antes hay que saber qué medir; después, qué hacer con lo que captura.",
    items: [
      { ...otroFrente("informacion"), texto: "Lo que captura el dron llega a un tablero que se actualiza solo." },
      { ...otroFrente("analitica"), texto: "Con el histórico de vuelos, anticipar rendimiento y riesgo por zona." },
    ],
  },
  cierre: {
    titulo: "¿Quieres conocer qué solución con drones puede aplicarse a tu operación?",
    texto: "Hablemos de tu proyecto.",
    cta: CTA_PRINCIPAL,
  },
};

function otroFrente(id: IdFrente) {
  const f = frente(id);
  return { titulo: f.nombre, icono: f.icono, ruta: f.ruta };
}
