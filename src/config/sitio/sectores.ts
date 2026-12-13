/**
 * Contenido de las páginas de sector y de /sectores. Fuente: docs/contenido-sitio.md §3.
 * Desde el ADR 0008 (fase 2) cada sector se recorre por las áreas de su operación (S2) y cada área enlaza
 * a los frentes que intervienen; sale la escalera. Los textos de cada área salen de "Lo que hacemos aquí".
 * Solo en español hasta la fase de traducción (ADR 0004). Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import type { DatosImagen } from "@/components/ui/Imagen";
import type { DatosPrueba } from "@/components/sections/FranjaPrueba";
import type { DatosEtapa } from "@/components/sections/Recorrido";
import type { EnlaceNav } from "@/lib/navegacion";
import { CTA_PRINCIPAL, RUTAS, SECTORES, frente, type IdFrente } from "./mapa";

/** Etiquetas de los frentes que intervienen en un área. */
const en = (...ids: IdFrente[]) => ids.map((id) => ({ etiqueta: frente(id).nombre, ruta: frente(id).ruta }));

export type PaginaSector = {
  slug: string;
  ruta: string;
  nombre: string;
  /** Línea de contexto para el menú y para /sectores. */
  linea: string;
  metadatos: { titulo: string; descripcion: string };
  hero: { antetitulo: string; titulo: string; bajada: string; cta: EnlaceNav; imagen: DatosImagen };
  /**
   * Lo que solemos oír en el sector, con el diseño de "Dónde estás" de los servicios (PreguntasRespuestas):
   * la frase como título y la idea general a la izquierda; los puntos de detalle a la derecha.
   */
  dolor?: { titulo: string; texto: string; puntos: readonly { titulo: string; texto: string }[] };
  /** Del área donde nace el dato a la gerencia (S2). */
  recorrido: { titulo: string; etapas: readonly DatosEtapa[] };
  /** Espacio de caso reservado: vacío hasta que un proyecto cierre (§2). Sin casos, la franja no se muestra. */
  casos: readonly DatosPrueba[];
  /** "Por qué nos entienden en este sector", como cierre. */
  cierre: { titulo: string; texto: string };
};

const imagenDe = (ruta: string, alt: string): DatosImagen => ({ src: SECTORES.find((s) => s.ruta === ruta)!.imagen!, alt });

const ENERGIA: PaginaSector = {
  slug: "energia-petroleo-gas",
  ruta: RUTAS.energia,
  nombre: "Energía, petróleo y gas",
  linea: "Información integrada y analítica para decidir a tiempo",
  metadatos: {
    titulo: "Energía, petróleo y gas: producción y mantenimiento con datos",
    descripcion:
      "Gestión de información, control de producción y mantenimiento de equipos, con modelos descriptivos, predictivos y prescriptivos para decidir a tiempo.",
  },
  hero: {
    antetitulo: "Energía, petróleo y gas",
    titulo: "De datos que informan a modelos que anticipan",
    bajada:
      "Unimos la información de toda tu operación en una sola fuente confiable, con analítica que explica, predice y recomienda. El resultado: menos interrupciones imprevistas, activos que rinden más y decisiones que llegan antes que el problema.",
    cta: CTA_PRINCIPAL,
    // El menú usa la vista aérea (SECTORES en mapa.ts); la página, el campo rodeado de naturaleza.
    imagen: {
      src: "/verticals/energia_campo_valle.webp",
      alt: "Unidad de bombeo en un campo petrolero rodeado de pastizales, bosque y el valle de un río",
    },
  },
  dolor: {
    titulo: "Los datos están; integrarlos le quita tiempo al análisis",
    texto:
      "En energía, petróleo y gas la información abunda: sensores, sistemas de control, reportes de turno, órdenes de trabajo y hojas de cálculo. El reto no es generarla sino integrarla a tiempo: cuando cada fuente vive por separado, ingenieros y analistas dedican a consolidar las horas que podrían dedicar a decidir.",
    puntos: [
      {
        titulo: "Fuentes que no se hablan",
        texto: "Cada área trabaja con su propio sistema, y conciliar sus cifras toma tiempo de personas clave.",
      },
      {
        titulo: "Pérdidas difíciles de atribuir",
        texto: "Saber cuánto se dejó de producir es inmediato; atribuirlo a un evento, un equipo o una zona exige cruzar varias fuentes.",
      },
      {
        titulo: "Del calendario a la condición",
        texto: "Pasar del mantenimiento por calendario al mantenimiento por condición exige datos del equipo integrados y continuos.",
      },
      {
        titulo: "Análisis que compite con la operación",
        texto: "Los modelos que la gerencia necesita compiten por tiempo con la operación del día a día.",
      },
    ],
  },
  // Las etapas siguen la escala de la analítica (descriptiva, diagnóstica, predictiva, prescriptiva):
  // una pregunta por paso, válida para cualquier área del sector, y la ganancia como título.
  recorrido: {
    titulo: "Cuatro preguntas que tu operación responde a tiempo",
    etapas: [
      {
        area: "Qué pasa",
        icono: "datos",
        titulo: "Toda la operación en una sola vista",
        texto: "Sensores, sistemas de control, reportes de turno y registros de campo en una fuente confiable y actualizada, con captura sin señal y evidencia. Igual para un pozo, una planta, una red o un ducto.",
        etiquetas: en("informacion"),
      },
      {
        area: "Por qué pasó",
        icono: "analisis",
        titulo: "Cada desviación, con su causa",
        texto: "Cuando la producción, la disponibilidad o el costo se apartan de la meta, el evento, el equipo y la zona aparecen asociados, sin tener que cruzar fuentes.",
        etiquetas: en("seguimiento", "informacion"),
      },
      {
        area: "Qué pasará",
        icono: "actividad",
        titulo: "La falla se ve antes de que llegue",
        texto: "Modelos de machine learning que aprenden el comportamiento normal de tus activos, detectan anomalías y anticipan fallas, pérdidas o desvíos con tiempo para ajustar el plan antes de que pare el equipo.",
        etiquetas: en("seguimiento", "analitica"),
      },
      {
        area: "Qué hacer",
        icono: "gerencia",
        titulo: "La mejor decisión, a tiempo",
        texto: "Modelos prescriptivos que comparan escenarios y recomiendan la acción, y agentes de IA que responden en lenguaje natural sobre cualquier área de la operación.",
        etiquetas: en("analitica", "gestion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Empezamos por la decisión que necesitas tomar, no por la tecnología.",
    texto: "Trabajamos con los equipos técnicos de cada área y partimos de su conocimiento: la tecnología llega cuando ya sabemos qué tiene que resolver.",
  },
};

const AGROINDUSTRIA: PaginaSector = {
  slug: "agroindustria",
  ruta: RUTAS.agroindustria,
  nombre: "Agroindustria",
  linea: "Cacao y aguacate: captura en campo, trazabilidad y automatización de riego",
  metadatos: {
    titulo: "Agroindustria: trazabilidad y captura en campo",
    descripcion: "Captura en campo sin señal, trazabilidad para certificación, drones y riego automatizado, para decidir con información de todo el lote.",
  },
  hero: {
    antetitulo: "Agroindustria",
    titulo: "Del dato que nace en el cuaderno al que llega a tiempo para decidir",
    bajada:
      "Cuadernos, WhatsApp y planillas que alguien digita en la noche. Para cuando la información llega a una decisión, la ventana para actuar ya se cerró — y en agro esa ventana dura días, no meses.",
    cta: CTA_PRINCIPAL,
    imagen: imagenDe(RUTAS.agroindustria, "Productor en un cultivo de cacao con mazorcas recién cosechadas en un canasto"),
  },
  dolor: {
    titulo: "Coordinamos todo por WhatsApp y nadie sabe quién hizo qué",
    texto:
      "Equipos en campo, múltiples sedes o procesos entre áreas que se coordinan por WhatsApp y correo. Sin trazabilidad centralizada, es difícil saber qué pasó, quién lo hizo y cuándo, hasta que el error ya tiene consecuencias.",
    puntos: [
      {
        titulo: "El cuaderno que se digita en la noche",
        texto: "Cuadernos, WhatsApp y planillas: el dato llega a la oficina horas o días después de que ocurrió.",
      },
      {
        titulo: "Sin señal, sin registro",
        texto: "En campo la conectividad falla y el operario tiene las manos ocupadas: una app que exige señal no se usa.",
      },
      {
        titulo: "Labor y evidencia separadas",
        texto: "Lo que se hizo, quién lo hizo y la foto que lo prueba quedan en lugares distintos, y la certificación se arma a mano.",
      },
      {
        titulo: "La ventana se cierra",
        texto: "En agro la ventana para actuar dura días, no meses. Cuando el dato llega a una decisión, ya pasó.",
      },
    ],
  },
  recorrido: {
    titulo: "Del campo a la gerencia, a tiempo para actuar",
    etapas: [
      {
        area: "Campo",
        icono: "cultivo",
        titulo: "Registras todo, aun sin señal",
        texto: "Captura en el sitio que sincroniza al volver la conexión, sensores en cultivo y riego que se activa según la condición medida.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Parcela",
        icono: "mapa",
        titulo: "Ves el lote entero sin recorrerlo",
        texto: "Drones multiespectrales, parcelas georreferenciadas y conteo de frutos por visión por computador: el estado de cada parcela en un mapa.",
        etiquetas: [...en("informacion", "analitica"), { etiqueta: "Drones", ruta: RUTAS.drones }],
      },
      {
        area: "Certificación",
        icono: "evidencia",
        titulo: "Auditorías que se pasan con evidencia",
        texto: "Cada labor con su responsable, su fecha y su evidencia, lista para mostrar en certificación y cumplimiento.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Decides por lote, no por promedio",
        texto: "Indicadores por lote, parcela y productor, con anticipación de rendimiento y de riesgo por zona.",
        etiquetas: en("gestion", "analitica"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Una app que exige señal no se usa.",
    texto:
      "El equipo viene de trabajar con productores de cacao, aguacate y flores. Sabemos que la conectividad falla y que el operario tiene las manos ocupadas.",
  },
};

const AVICULTURA: PaginaSector = {
  slug: "avicultura",
  ruta: RUTAS.avicultura,
  nombre: "Avicultura",
  linea: "Indicadores de lote capturados donde ocurren",
  metadatos: {
    titulo: "Avicultura: conversión y mortalidad por lote",
    descripcion: "Conversión, mortalidad y consumo comparables entre lotes, con alertas durante el lote para actuar antes del cierre y no después.",
  },
  hero: {
    antetitulo: "Avicultura",
    titulo: "De la planilla que se consolida cuando el lote ya cerró a la alerta que llega el martes",
    bajada:
      "En avicultura el costo de reaccionar tarde no se mide en meses sino en lotes. Conversión, mortalidad y consumo cuentan una historia todos los días, y esa historia normalmente vive en planillas que se revisan cuando ya no hay nada que corregir.",
    cta: CTA_PRINCIPAL,
    imagen: imagenDe(RUTAS.avicultura, "Galpón abierto de pollos de engorde con líneas de comederos"),
  },
  dolor: {
    titulo: "Los indicadores llegan cuando el lote ya cerró",
    texto: "Los indicadores existen y son estándar del sector; lo que falta es que lleguen a tiempo.",
    puntos: [
      {
        titulo: "El costo se mide en lotes",
        texto: "Reaccionar tarde no cuesta meses: cuesta un lote entero.",
      },
      {
        titulo: "La historia vive en planillas",
        texto: "Conversión, mortalidad y consumo se anotan todos los días, pero se consolidan cuando ya no hay nada que corregir.",
      },
      {
        titulo: "La desviación se ve al cierre",
        texto: "Un cambio en el consumo o en la mortalidad se descubre cuando el lote termina, no el día en que empieza.",
      },
      {
        titulo: "Granjas que no se comparan",
        texto: "Cada galpón lleva su propia planilla y los lotes no se pueden comparar entre granjas.",
      },
    ],
  },
  recorrido: {
    titulo: "Del galpón a la gerencia, antes de que el lote cierre",
    etapas: [
      {
        area: "Galpón",
        icono: "galpon",
        titulo: "Cada día del galpón, registrado",
        texto: "Mortalidad, consumo y peso capturados en el galpón el mismo día, con sensores de ambiente donde aportan.",
        etiquetas: en("informacion"),
      },
      {
        area: "Lote en curso",
        icono: "alerta",
        titulo: "Corriges cuando todavía sirve",
        texto: "Alertas cuando conversión, mortalidad o consumo se apartan de lo esperado, y detección de anomalías durante el lote, no al cerrarlo.",
        etiquetas: en("analitica", "seguimiento"),
      },
      {
        area: "Resultado",
        icono: "tendencia",
        titulo: "Ves el cierre desde los primeros días",
        texto: "Modelos que anticipan el resultado del lote a partir de sus primeros días, con tiempo para cambiar el rumbo.",
        etiquetas: en("analitica"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Cada granja aprende de la mejor",
        texto: "Conversión, mortalidad y consumo comparables entre lotes y entre granjas, para repetir lo que funciona.",
        etiquetas: en("gestion", "informacion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Partimos de los indicadores que el sector ya usa.",
    texto: "No proponemos métricas nuevas antes de que las que existen estén bien medidas.",
  },
};

const AGRICULTURA_PROTEGIDA: PaginaSector = {
  slug: "agricultura-protegida",
  ruta: RUTAS.agriculturaProtegida,
  nombre: "Agricultura protegida",
  linea: "Clima, riego y producción bajo cubierta, medidos y controlados",
  metadatos: {
    titulo: "Agricultura protegida: control de clima en invernadero",
    descripcion: "Temperatura, humedad, CO₂ y riego medidos y controlados bajo cubierta, para prevenir plagas y enfermedades y planear la cosecha por nave o bloque.",
  },
  hero: {
    antetitulo: "Agricultura protegida",
    titulo: "Del invernadero que se ajusta por recorrido al clima que se controla con datos",
    bajada:
      "Flores, hongos, hortalizas y frutos bajo cubierta dependen de lo mismo: temperatura, humedad, CO₂, riego y luz. Cuando el clima se mueve sin que nadie lo vea, la cosecha se corre, la calidad cae y la enfermedad ya te lleva ventaja.",
    cta: CTA_PRINCIPAL,
    imagen: {
      src: "/verticals/agricultura_protegida_collage.webp",
      alt: "Invernadero de rosas, cuarto de cultivo de hongos, invernadero de tomate, sensor de clima e hidroponía vertical",
    },
  },
  dolor: {
    titulo: "La botrytis apareció y nadie sabe qué noche empezó",
    texto:
      "Bajo cubierta, el clima explica buena parte de lo que después aparece en el cultivo. Una madrugada húmeda sin ventilar, un mediodía de calor seco o una semana con el CO₂ fuera de rango no se notan el día que pasan: se notan días después, en la planta y en la cosecha. Con el clima medido y controlado, previenes en lugar de curar, aplicas cuando el riesgo es real y planeas la cosecha con fechas y calidad más predecibles.",
    puntos: [
      {
        titulo: "Enfermedades que avanzan con la humedad",
        texto: "Botrytis y mildiu en flores y hortalizas; mancha bacteriana y moho verde en hongos.",
      },
      {
        titulo: "Plagas que se disparan con el calor seco",
        texto: "Ácaros y trips aprovechan los días de calor y aire seco que nadie registró.",
      },
      {
        titulo: "Aplicaciones a ciegas",
        texto: "Por calendario o de emergencia, porque no se sabe cuándo el riesgo es real.",
      },
      {
        titulo: "Cosechas que no se pueden planear",
        texto: "Se adelantan o se atrasan, y la calidad cambia de una nave a otra.",
      },
    ],
  },
  recorrido: {
    titulo: "Del clima que se controla a la cosecha que se planea",
    etapas: [
      {
        area: "Clima",
        icono: "sensor",
        titulo: "Ves el riesgo antes que la enfermedad",
        texto: "Sensores de temperatura, humedad, CO₂ y luz por nave, con histórico y alertas cuando una condición sale del rango sano del cultivo, antes de que aparezca el síntoma.",
        etiquetas: en("informacion", "analitica"),
      },
      {
        area: "Ventilación",
        icono: "flujo",
        titulo: "El clima se corrige solo, aun de noche",
        texto: "Riego y ventilación automatizados según lo medido: la humedad que favorece la botrytis sale a tiempo, sin esperar al recorrido de la mañana.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Nave o bloque",
        icono: "camas",
        titulo: "Cada aplicación, en su nave y su fecha",
        texto: "Labores, aplicaciones y producción registradas por nave, bloque, cama o estantería: qué se hizo, dónde y con qué resultado.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Cosechas que se pueden planear",
        texto: "Producción y calidad por unidad de cultivo, cruzadas con el clima que tuvo cada una: sabes por qué una nave rindió distinto y anticipas la cosecha.",
        etiquetas: en("gestion", "analitica"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Trabajamos con la unidad real del cultivo.",
    texto: "Nave, bloque, cama o estantería: no promedios de finca.",
  },
};

/** En el orden del menú. */
export const SECTORES_PAGINAS: readonly PaginaSector[] = [ENERGIA, AGROINDUSTRIA, AVICULTURA, AGRICULTURA_PROTEGIDA];

/** Textos comunes a las cuatro páginas de sector. */
export const COMUN_SECTOR = {
  dolor: { antetitulo: "Lo que solemos oír" },
  recorrido: { antetitulo: "Cómo se ve en tu operación" },
  cta: CTA_PRINCIPAL,
};
