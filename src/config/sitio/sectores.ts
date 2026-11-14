/**
 * Contenido de las páginas de sector y de /sectores. Fuente: docs/contenido-sitio.md §3.
 * Desde el ADR 0008 (fase 2) cada sector se recorre por las áreas de su operación (S2) y cada área enlaza
 * a los frentes que intervienen; sale la escalera. Los textos de cada área salen de "Lo que hacemos aquí".
 * Solo en español hasta la fase de traducción (ADR 0004). Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import type { DatosImagen } from "@/components/ui/Imagen";
import type { NombreIcono } from "@/components/ui/Icono";
import type { DatosBloque } from "@/components/sections/TextoConImagen";
import type { DatosPrueba } from "@/components/sections/FranjaPrueba";
import type { DatosEtapa } from "@/components/sections/Recorrido";
import type { EnlaceNav } from "@/lib/navegacion";
import { CTA_PRINCIPAL, RUTAS, SECTORES, frente, type IdFrente } from "./mapa";
import { CIERRE_INTERIOR, INICIO } from "./inicio";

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
  /** Lo que solemos oír en el sector. Solo si el documento lo desarrolla. */
  dolor?: { bloques: readonly DatosBloque[] };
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
  linea: "Eventos de operación, producción diferida e indicadores comparables entre campos",
  metadatos: {
    titulo: "Energía, petróleo y gas: indicadores de operación",
    descripcion: "Eventos de operación, producción diferida e indicadores comparables entre campos, para saber a tiempo qué causa concentra las pérdidas.",
  },
  hero: {
    antetitulo: "Energía, petróleo y gas",
    titulo: "De la falla que se registra en tres formatos al indicador que compara los tres campos",
    bajada:
      "El evento se registra en un lado, el impacto en otro, y la relación entre los dos la sostiene una persona con una hoja de cálculo. Cuando quieres saber qué causa concentra tus pérdidas, la respuesta llega tarde y no es comparable entre campos.",
    cta: CTA_PRINCIPAL,
    imagen: imagenDe(RUTAS.energia, "Técnico en campo junto a un tablero de órdenes de trabajo"),
  },
  dolor: {
    bloques: [
      {
        titulo: "Lo que solemos oír: tenemos los datos pero no podemos usarlos",
        texto:
          "Los datos están ahí, pero analizarlos en tiempo real requiere tiempo y personal que la operación no tiene disponible. Las oportunidades pasan y los problemas se detectan tarde — cuando ya tienen un costo visible.",
        /** Ilustrativa. Se reemplaza por capturas propias del formulario y del tablero cuando existan (§3). */
        imagen: {
          src: "/verticals/entornos_alta_carga_manual_informacion.webp",
          alt: "Persona consolidando a mano registros en papel y hojas de cálculo",
        },
      },
    ],
  },
  recorrido: {
    titulo: "Del campo a la gerencia",
    etapas: [
      {
        area: "Campo",
        icono: "mapa",
        titulo: "El evento se registra donde ocurre",
        texto: "Registro de eventos sin conexión, con ubicación y evidencia fotográfica.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Operación",
        icono: "operacion",
        titulo: "Cada evento con su impacto",
        texto: "Producción diferida asociada al evento, sin cruce manual, con una clasificación única entre campos.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Análisis",
        icono: "analisis",
        titulo: "Dónde se concentra la pérdida",
        texto: "Mapa de incidencia, recurrencia por causa, estructura y zona, y anticipación de eventos.",
        etiquetas: en("analitica"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Campos que se pueden comparar",
        texto: "Indicadores comparables mes contra mes y año contra año, calculados solos.",
        etiquetas: en("gestion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "La conversación arranca en la falla, no en la arquitectura.",
    texto: "Trabajamos con equipos de mantenimiento, no con áreas de tecnología.",
  },
};

const AGROINDUSTRIA: PaginaSector = {
  slug: "agroindustria",
  ruta: RUTAS.agroindustria,
  nombre: "Agroindustria",
  linea: "Cacao, aguacate y flores: captura en campo, trazabilidad y automatización de riego",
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
    imagen: imagenDe(RUTAS.agroindustria, "Dron sobre un cultivo, mapa de parcelas en una tableta, conteo de frutos e índice de vegetación"),
  },
  dolor: {
    bloques: [
      {
        titulo: "Lo que solemos oír: coordinamos todo por WhatsApp y nadie sabe quién hizo qué",
        texto:
          "Equipos en campo, múltiples sedes o procesos entre áreas que se coordinan por WhatsApp y correo. Sin trazabilidad centralizada, es difícil saber qué pasó, quién lo hizo y cuándo — hasta que el error ya tiene consecuencias.",
      },
    ],
  },
  recorrido: {
    titulo: "Del campo a la gerencia",
    etapas: [
      {
        area: "Campo",
        icono: "cultivo",
        titulo: "El dato nace donde ocurre",
        texto: "Captura sin señal, sensores en cultivo y riego según condición medida.",
        etiquetas: en("informacion", "seguimiento"),
      },
      {
        area: "Lote y parcela",
        icono: "mapa",
        titulo: "Todo el lote a la vista",
        texto: "Drones multiespectrales, parcelas georreferenciadas y conteo por visión por computador.",
        etiquetas: [...en("informacion", "analitica"), { etiqueta: "Drones", ruta: RUTAS.drones }],
      },
      {
        area: "Certificación",
        icono: "evidencia",
        titulo: "Trazabilidad que se puede mostrar",
        texto: "Cada labor con su registro y su evidencia, lista para certificación y cumplimiento.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Indicadores por unidad real",
        texto: "Por lote, parcela y productor, con anticipación de rendimiento y de riesgo por zona.",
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
    imagen: imagenDe(RUTAS.avicultura, "Persona consolidando a mano registros en papel y hojas de cálculo"),
  },
  dolor: {
    bloques: [
      {
        titulo: "Lo que solemos oír: los indicadores llegan cuando el lote ya cerró",
        texto: "Los indicadores existen y son estándar del sector; lo que falta es que lleguen a tiempo.",
      },
    ],
  },
  recorrido: {
    titulo: "Del galpón a la gerencia",
    etapas: [
      {
        area: "Galpón",
        icono: "galpon",
        titulo: "El registro del día, en el galpón",
        texto: "Registro diario por galpón, capturado donde ocurre.",
        etiquetas: en("informacion"),
      },
      {
        area: "Lote en curso",
        icono: "alerta",
        titulo: "La alerta llega durante el lote",
        texto: "Alertas por desviación durante el lote, no al cerrarlo, y detección de anomalías.",
        etiquetas: en("analitica", "seguimiento"),
      },
      {
        area: "Resultado del lote",
        icono: "tendencia",
        titulo: "El resultado, antes del cierre",
        texto: "Anticipación del resultado de lote a partir de los primeros días.",
        etiquetas: en("analitica"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "Lotes y granjas comparables",
        texto: "Conversión, mortalidad y consumo comparables entre lotes y entre granjas.",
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

const FLORICULTURA: PaginaSector = {
  slug: "floricultura",
  ruta: RUTAS.floricultura,
  nombre: "Floricultura",
  linea: "Condiciones de invernadero y productividad por unidad de cultivo",
  metadatos: {
    titulo: "Floricultura: monitoreo de invernadero y labores",
    descripcion: "Condiciones de invernadero, labores por bloque y productividad por unidad de cultivo, capturadas en campo y reunidas en un solo tablero.",
  },
  hero: {
    antetitulo: "Floricultura",
    titulo: "Del recorrido y la experiencia al bloque que se explica con datos",
    bajada:
      "Temperatura, humedad, riego y labores por cama generan información continua. Sin captura ni consolidación, las decisiones se toman por recorrido — que funciona hasta que hay que explicar por qué un bloque rindió distinto.",
    cta: CTA_PRINCIPAL,
    imagen: imagenDe(RUTAS.floricultura, "Diagrama de captura en campo, consolidación en la nube y tableros"),
  },
  recorrido: {
    titulo: "Del invernadero a la gerencia",
    etapas: [
      {
        area: "Invernadero",
        icono: "cultivo",
        titulo: "Condiciones medidas y con historia",
        texto: "Sensores de condiciones con histórico consultable y alertas por condición fuera de rango.",
        etiquetas: en("informacion", "analitica"),
      },
      {
        area: "Bloque y cama",
        icono: "camas",
        titulo: "Cada labor en su lugar",
        texto: "Registro de labores por bloque, cama y barilla.",
        etiquetas: en("seguimiento"),
      },
      {
        area: "Productividad",
        icono: "grafica",
        titulo: "Por qué un bloque rindió distinto",
        texto: "Tableros de productividad por unidad de cultivo y modelos que relacionan condiciones con resultado.",
        etiquetas: en("informacion", "analitica"),
      },
      {
        area: "Gerencia",
        icono: "gerencia",
        titulo: "La unidad real, no el promedio",
        texto: "Bloque, cama, barilla: no promedios de finca.",
        etiquetas: en("gestion"),
      },
    ],
  },
  casos: [],
  cierre: {
    titulo: "Trabajamos con la unidad real de la operación.",
    texto: "Bloque, cama, barilla — no promedios de finca.",
  },
};

/** En el orden del menú. */
export const SECTORES_PAGINAS: readonly PaginaSector[] = [ENERGIA, AGROINDUSTRIA, AVICULTURA, FLORICULTURA];

/** Textos comunes a las cuatro páginas de sector. */
export const COMUN_SECTOR = {
  recorrido: { antetitulo: "Cómo se ve en tu operación" },
  metodo: INICIO.metodo,
  cta: CTA_PRINCIPAL,
};

/** /sectores (F9A): cada sector con su foto, su línea y su recorrido. */
export const SECTORES_OVERVIEW = {
  ruta: RUTAS.sectores,
  metadatos: {
    titulo: "Sectores: tecnología para energía y agroindustria",
    descripcion:
      "Energía, agroindustria, avicultura y floricultura: dónde ya trabajamos y cómo se ve cada solución en la operación de cada sector.",
  },
  hero: {
    antetitulo: "Sectores",
    titulo: "Conocemos cómo se opera en tu industria",
    bajada: "No llegamos a aprender tu operación con tu presupuesto. Estos son los sectores donde ya trabajamos.",
    cta: CTA_PRINCIPAL,
    icono: "operacion" as NombreIcono,
  },
  tarjetas: SECTORES_PAGINAS.map((s) => ({
    titulo: s.nombre,
    texto: s.linea,
    imagen: { src: s.hero.imagen.src, alt: "" },
    pie: s.recorrido.etapas.map((e) => e.area).join(" → "),
    enlace: { etiqueta: "Ver el sector →", ruta: s.ruta },
  })),
  cierre: CIERRE_INTERIOR,
};
