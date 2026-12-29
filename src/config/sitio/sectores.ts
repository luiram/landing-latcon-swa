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
import { CTA_PRINCIPAL, RUTAS, frente, type IdFrente } from "./mapa";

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

const ENERGIA: PaginaSector = {
  slug: "energia-petroleo-gas",
  ruta: RUTAS.energia,
  nombre: "Energía, petróleo y gas",
  linea: "Información integrada y analítica para decidir a tiempo",
  metadatos: {
    titulo: "Energía, petróleo y gas: producción y mantenimiento",
    descripcion:
      "Gestión de información, control de producción y mantenimiento de equipos, con modelos descriptivos, predictivos y prescriptivos para decidir a tiempo.",
  },
  hero: {
    antetitulo: "Energía, petróleo y gas",
    titulo: "De datos que informan a modelos que anticipan",
    bajada:
      "Unimos la información de toda tu operación en una sola fuente confiable, con analítica que explica, predice y recomienda. El resultado: menos interrupciones imprevistas, activos que rinden más y decisiones que llegan antes que el problema.",
    cta: CTA_PRINCIPAL,
    // El menú usa la vista aérea (SECTORES en mapa.ts); la página, un collage de planta, boca de pozo y
    // sala de control, imágenes generadas con IA y capa de visión hecha por LATCON (etiquetas en inglés).
    imagen: {
      src: "/verticals/energia_collage.webp",
      alt: "Planta de producción en los Llanos con tanques, tratamiento de agua, estación de bombeo y una torre eléctrica marcados por un sistema de visión; un operario en una boca de pozo y una sala de control con un aviso temprano sobre el mapa del campo",
    },
  },
  dolor: {
    titulo: "Tenemos los datos, pero la decisión sigue llegando tarde",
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
  linea: "Café, cacao, palma y frutas de exportación: captura en campo, trazabilidad y automatización de riego",
  metadatos: {
    titulo: "Agroindustria: trazabilidad y captura en campo",
    descripcion:
      "Captura en campo sin señal, trazabilidad para certificación, drones y riego automatizado para café, cacao, palma y frutas de exportación.",
  },
  hero: {
    antetitulo: "Agroindustria",
    titulo: "De consolidar después a decidir mientras ocurre",
    bajada:
      "En café, cacao, palma o frutas de exportación como aguacate, banano o mango, tu operación avanza todos los días, pero la información suele consolidarse después, cuando ya es tarde para ajustar lo que estaba pendiente. Conectamos lo que ocurre en campo con quienes toman las decisiones, para que cada área trabaje con información al día y tenga la evidencia lista cuando la necesite.",
    cta: CTA_PRINCIPAL,
    // El menú conserva la cosecha de cacao (SECTORES en mapa.ts); la página, una imagen generada con IA
    // (ADR 0008): dron, mapa de vigor y acercamientos del cultivo, y el productor revisando la tableta.
    imagen: {
      src: "/verticals/agroindustria_precision_cacao.webp",
      alt: "Dron sobre un cultivo de cacao con un mapa de vigor proyectado, acercamientos a una hoja enferma, al mapa del lote, a las mazorcas en el tronco y al suelo, y un productor que revisa mapas y tendencias en una tableta",
    },
  },
  dolor: {
    titulo: "Coordinamos todo por WhatsApp y nadie sabe quién hizo qué",
    texto:
      "La labor se anota en una planilla o en un Excel, se reporta por WhatsApp y se digita días después en la oficina. Cuando alguien pide la evidencia, consolidarla, validarla y corregirla le quita a tu equipo un tiempo que debería ir a la operación.",
    puntos: [
      {
        titulo: "El plan de labores se queda en el papel",
        texto: "Podas, fertilizaciones, control de malezas y cosechas se planean, pero sin ver qué se hizo y qué quedó pendiente, se atrasan sin que nadie lo note a tiempo, y la producción lo paga.",
      },
      {
        titulo: "Sin señal, sin registro",
        texto: "En campo la conectividad falla y el operario tiene las manos ocupadas: si el registro exige señal, no se hace.",
      },
      {
        titulo: "Labor y evidencia separadas",
        texto: "Lo que se hizo, quién lo hizo y la foto que lo prueba quedan en lugares distintos, y la certificación se arma a mano.",
      },
      {
        titulo: "El comprador pregunta de dónde viene",
        texto:
          "Compradores y certificaciones piden saber de qué parcela sale cada lote y quién hizo cada labor. Los compradores europeos, además, que el café, el cacao o la palma vengan de tierras libres de deforestación, y la fruta fresca necesita su predio registrado ante el ICA para exportar.",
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
        titulo: "La evidencia lista para cada auditoría",
        texto: "Cada labor con su responsable, su fecha y su evidencia, lista para mostrar en certificación y cumplimiento.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Decides por lote, no por promedio",
        texto: "El plan de labores frente a lo ejecutado, e indicadores por lote, parcela y productor, con anticipación de rendimiento y de riesgo por zona.",
        etiquetas: en("gestion", "analitica"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Una app que exige señal no se usa.",
    texto:
      "El equipo viene de trabajar con productores de cacao y aguacate. Sabemos que la conectividad falla y que el operario tiene las manos ocupadas.",
  },
};

const AVICULTURA: PaginaSector = {
  slug: "avicultura",
  ruta: RUTAS.avicultura,
  nombre: "Avicultura",
  linea: "Galpones automatizados para engorde y postura",
  metadatos: {
    titulo: "Avicultura de precisión: galpones automatizados",
    descripcion:
      "Galpones de engorde y postura con ambiente automatizado, consumo de alimento y agua medido y alertas a tiempo, para menos mortalidad y mejor conversión.",
  },
  hero: {
    antetitulo: "Avicultura",
    titulo: "De ajustar el galpón a mano a que se ajuste solo y te avise",
    bajada:
      "El alimento, la mano de obra y la energía son los mayores costos de cada lote, y los tres dependen de que el galpón esté bien manejado a toda hora. Automatizamos el ambiente del galpón con los rangos que define tu equipo técnico y te avisamos cuando algo se sale de lo esperado, para que el lote convierta mejor con menos trabajo manual.",
    cta: CTA_PRINCIPAL,
    imagen: {
      src: "/verticals/avicultura_collage.webp",
      alt: "Galpón de engorde con ventiladores, sensores, línea de comederos y un pollo con su peso marcados por un sistema de visión, y un aviso temprano sobre los bebederos; pollitos bajo la criadora y gallinas de postura con la banda de huevos",
    },
  },
  dolor: {
    titulo: "Las condiciones del galpón cambian más rápido de lo que alcanzamos a corregir",
    texto:
      "Cortinas, ventiladores, luces, comederos y bebederos se manejan a mano, y dependen de que alguien esté ahí para hacerlo. Cuando el clima cambia de noche o llega una tarde de calor, el ajuste llega tarde, y el efecto aparece después en la conversión, la postura y la mortalidad.",
    puntos: [
      {
        titulo: "Calor y humedad que no perdonan",
        texto: "Cuando el ambiente pasa el confort del ave, come menos, convierte peor, baja la postura y sube la mortalidad.",
      },
      {
        titulo: "Engorde y postura, cada uno con su programa",
        texto: "El pollo de engorde y la gallina de postura necesitan un programa de iluminación y un ambiente distintos en cada etapa, y sostenerlos a mano exige estar pendiente todos los días.",
      },
      {
        titulo: "Alimento y agua que no se ven",
        texto: "Sin medir el consumo ni el nivel del silo, el desperdicio y el pedido que llega tarde se descubren cuando ya costaron. Y el agua, que suele avisar primero de un problema de salud, casi nunca se mide a diario.",
      },
      {
        titulo: "Registros que se arman a mano",
        texto: "Pesajes, mortalidad y registros de bioseguridad se llevan en planillas, y consolidarlos para quien los pida le quita tiempo al galpón.",
      },
    ],
  },
  recorrido: {
    titulo: "Del galpón a la gerencia, mientras el lote avanza",
    etapas: [
      {
        area: "Ambiente",
        icono: "sensor",
        titulo: "El galpón se ajusta solo, aun de noche",
        texto: "Temperatura, humedad, ventilación e iluminación medidas y ajustadas de forma automática, con los rangos y el programa de luz que define tu equipo técnico para engorde o postura.",
        etiquetas: en("seguimiento", "informacion"),
      },
      {
        area: "Alimento y agua",
        icono: "galpon",
        titulo: "Cada kilo de alimento, a la vista",
        texto: "Consumo de alimento y agua medido por galpón, nivel del silo con aviso para pedir a tiempo, pesaje automático de las aves y conexión con comederos y bebederos.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Lote en curso",
        icono: "alerta",
        titulo: "Menos mortalidad, porque actúas a tiempo",
        texto: "Alertas cuando el consumo de agua, el peso, la postura o la mortalidad se apartan de lo esperado, y detección de aves muertas con cámaras, para corregir mientras el lote avanza.",
        etiquetas: en("analitica", "seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Mejores resultados, lote tras lote",
        texto: "Conversión, postura y mortalidad comparables entre lotes y granjas, con seguimiento remoto desde una app y los registros generados sin armarlos a mano, para repetir lo que funciona.",
        etiquetas: en("gestion", "informacion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Los rangos los define tu equipo técnico; nosotros los sostenemos día y noche.",
    texto: "Tu veterinario fija las condiciones de cada etapa del lote, la automatización las cumple y cada ajuste queda registrado.",
  },
};

const AGRICULTURA_PROTEGIDA: PaginaSector = {
  slug: "agricultura-protegida",
  ruta: RUTAS.agriculturaProtegida,
  nombre: "Agricultura protegida",
  linea: "Invernaderos automatizados: clima, riego y producción",
  metadatos: {
    titulo: "Agricultura protegida: invernaderos automatizados",
    descripcion:
      "Invernaderos con clima y riego automatizados: temperatura, humedad y CO₂ medidos y controlados para prevenir plagas y enfermedades y planear la cosecha.",
  },
  hero: {
    antetitulo: "Agricultura protegida",
    titulo: "De lo que alcanzas a ver a lo que el cultivo realmente siente",
    bajada:
      "Humedad, temperatura, CO₂, luz y la nutrición que llega por el riego cambian sin que nadie lo perciba, y deciden cuánto y qué tan bien produce cada invernadero. Con sensores las hacemos visibles, y el riego y la ventilación responden con los rangos que define tu equipo técnico, para prevenir en lugar de curar y planear la cosecha con más certeza.",
    cta: CTA_PRINCIPAL,
    imagen: {
      src: "/verticals/agricultura_protegida_collage.webp",
      alt: "Invernadero de rosas con sensores, ventilación y una cama marcados por un sistema de visión, y un aviso temprano de humedad sobre un bloque; invernadero de tomate con riego por goteo y cuarto de cultivo de hongos en estanterías",
    },
  },
  dolor: {
    titulo: "Cuando la plaga o la enfermedad aparece, empezó días atrás",
    texto:
      "Bajo cubierta, el clima explica buena parte de lo que después aparece en el cultivo. Una madrugada húmeda sin ventilar, un mediodía de calor seco o una semana con el CO₂ fuera de rango no se notan el día que pasan: se notan días después, en la planta y en la cosecha. Y con menos personal para recorrer cada invernadero, la ronda de la mañana ya no alcanza para verlo a tiempo.",
    puntos: [
      {
        titulo: "Plagas y enfermedades que siguen al clima",
        texto: "La humedad sin control favorece hongos como la botrytis y el mildiu; el calor seco, ácaros y trips.",
      },
      {
        titulo: "Aplicaciones a ciegas",
        texto: "Por calendario o de emergencia, porque no se sabe cuándo el riesgo es real.",
      },
      {
        titulo: "Producción que no se puede planear",
        texto: "La cosecha se adelanta o se atrasa y la calidad cambia de un invernadero a otro, así que es difícil saber cuánto y cuándo vas a cosechar.",
      },
      {
        titulo: "Vender la cosecha con respaldo",
        texto: "Quien compra la cosecha por anticipado quiere saber cómo se cultivó. Con trazabilidad, comprometer un lote deja de ser un riesgo.",
      },
    ],
  },
  recorrido: {
    titulo: "Del clima que se controla a la cosecha que se planea",
    etapas: [
      {
        area: "Clima y riego",
        icono: "sensor",
        titulo: "Ves el riesgo antes que la enfermedad",
        texto: "Sensores de temperatura, humedad, CO₂ y luz por invernadero, y de conductividad eléctrica y pH en el riego, con histórico y alertas cuando una condición sale del rango sano del cultivo, antes de que aparezca el síntoma.",
        etiquetas: en("informacion", "analitica"),
      },
      {
        area: "Ventilación",
        icono: "flujo",
        titulo: "Riego y ventilación que responden a tiempo",
        texto: "Riego y ventilación automatizados según lo medido y los rangos que define tu equipo técnico: la humedad que favorece los hongos sale a tiempo, también de madrugada.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Nave o bloque",
        icono: "camas",
        titulo: "Cada aplicación, en su nave y su fecha",
        texto: "Labores, aplicaciones y producción registradas por nave, bloque, cama o estantería: qué se hizo, dónde y con qué resultado, con la trazabilidad que pide tu comprador.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Cosechas que se pueden planear",
        texto: "Producción y calidad por unidad de cultivo, cruzadas con el clima que tuvo cada una: sabes por qué un invernadero rindió distinto, anticipas la cosecha y la comprometes con tus compradores con respaldo.",
        etiquetas: en("gestion", "analitica"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Lo que tu cultivo siente, a la vista de tu equipo.",
    texto: "Hablemos de tu invernadero y de las variables que hoy no alcanzas a ver, y te mostramos por dónde empezar.",
  },
};

/**
 * Salud (ADR 0009): consultorios médicos y odontológicos, clínicas pequeñas e IPS. Límites de redacción en
 * docs/objetivos-paginas.md §4: orienta sin diagnosticar, el profesional fija los criterios, el paciente sabe que hay IA
 * y autoriza cada fuente, los avisos llevan solo logística y WhatsApp es una opción. Sin detalles de ninguna negociación.
 */
const SALUD: PaginaSector = {
  slug: "salud",
  ruta: RUTAS.salud,
  nombre: "Salud",
  linea: "Seguimiento de pacientes dentro y fuera del consultorio",
  metadatos: {
    titulo: "Salud: seguimiento de pacientes en consultorios",
    descripcion:
      "Recordatorios, orientación entre consultas e información del paciente en un solo lugar para consultorios, clínicas e IPS, con tus criterios.",
  },
  hero: {
    antetitulo: "Salud",
    titulo: "De la consulta aislada al acompañamiento continuo, dentro y fuera del consultorio",
    bajada:
      "Entre una consulta y otra, el paciente decide solo: si vuelve a control, si sigue las indicaciones, a quién preguntar. Te ayudamos a acompañarlo con los criterios de tu equipo, y a reunir su información para que cada consulta empiece donde terminó la anterior.",
    cta: CTA_PRINCIPAL,
    // El menú usa solo la foto del odontólogo (SECTORES en mapa.ts); la página, un collage generado con IA (ADR 0008)
    // con pantallas y capa de visión hechas por LATCON (etiquetas en inglés, sin cifras).
    imagen: {
      src: "/verticals/salud_collage.webp",
      alt: "Odontólogo que le explica a una paciente su plan de cuidado y la próxima cita en un monitor, médica que revisa la historia unificada del paciente y, en casa, un reloj inteligente sincronizado y un celular con el aviso de control pendiente",
    },
  },
  dolor: {
    titulo: "El paciente no vuelve a control, y no sabemos por qué",
    texto:
      "En un consultorio, una clínica o una IPS, la atención no termina cuando el paciente sale. Pero entre una cita y otra, el seguimiento depende de llamadas y mensajes sueltos, y la información del paciente queda repartida entre la historia clínica, la agenda, la facturación y las apps que usa en su día a día.",
    puntos: [
      {
        titulo: "Citas que se pierden",
        texto: "Pacientes que no llegan o no reprograman, y espacios de agenda que quedan vacíos.",
      },
      {
        titulo: "Controles que no se cumplen",
        texto: "Tratamientos que necesitan seguimiento, y pacientes que no vuelven cuando deben.",
      },
      {
        titulo: "Información en varias partes",
        texto: "La historia clínica, la agenda, la facturación y los datos que el paciente registra en sus apps no se hablan.",
      },
      {
        titulo: "Tiempo administrativo",
        texto: "Recordatorios, confirmaciones y reportes hechos a mano le quitan tiempo a la atención.",
      },
    ],
  },
  recorrido: {
    titulo: "De la cita al acompañamiento, dentro y fuera del consultorio",
    etapas: [
      {
        area: "Agenda",
        icono: "alerta",
        titulo: "Cada paciente llega a su cita",
        texto:
          "Recordatorios y confirmaciones automáticas por la app de tu consultorio, con tu marca, o por WhatsApp, según prefiera cada paciente. Los avisos llevan solo la fecha, la hora y el lugar.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Entre consultas",
        icono: "conversacion",
        titulo: "El paciente sabe qué hacer y cuándo consultar",
        texto:
          "Orientación con los criterios que define tu equipo: recordatorios de indicaciones y hábitos, señales de alerta y la recomendación de consultar cuando hace falta. El paciente sabe que lo orienta un asistente de IA, y el diagnóstico lo hace siempre el profesional.",
        etiquetas: en("analitica", "seguimiento"),
      },
      {
        area: "Historia y datos",
        icono: "integracion",
        titulo: "La consulta empieza donde terminó la anterior",
        texto:
          "La información del paciente en un solo lugar: lo que registra tu equipo y, con su autorización, los datos de las apps y dispositivos que ya usa.",
        etiquetas: en("informacion"),
      },
      {
        area: "Dirección",
        icono: "gerencia",
        titulo: "Sabes quién volvió y quién no",
        texto:
          "Asistencia, controles cumplidos y pacientes que necesitan seguimiento, con los reportes que te piden listos sin armarlos a mano.",
        etiquetas: en("gestion", "informacion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Tus criterios, tus pacientes, su autorización.",
    texto:
      "Partimos de cómo atiende tu equipo hoy. La IA orienta y recuerda; el diagnóstico y el tratamiento los decide siempre el profesional, y cada paciente activa lo que quiere recibir.",
  },
};

/** En el orden del menú. */
export const SECTORES_PAGINAS: readonly PaginaSector[] = [ENERGIA, AGROINDUSTRIA, AVICULTURA, AGRICULTURA_PROTEGIDA, SALUD];

/** Textos comunes a las cinco páginas de sector. */
export const COMUN_SECTOR = {
  dolor: { antetitulo: "Lo que solemos oír" },
  recorrido: { antetitulo: "Cómo se ve en tu operación" },
  cta: CTA_PRINCIPAL,
};
