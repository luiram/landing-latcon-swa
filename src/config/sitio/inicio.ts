/**
 * Contenido del home. Fuente: docs/contenido-sitio.md §1, rehecho en el ADR 0008 (2026-11-13):
 * sin escalera, cuatro frentes de soluciones, método con sus cuatro etapas y franja de tecnologías.
 * Solo en español hasta la fase de traducción (ADR 0004).
 * Sin cifras, sin casos y sin nombres de clientes (reglas 6 y 7 de CLAUDE.md).
 */
import { CTA_PRINCIPAL, RUTAS } from "./mapa";

/**
 * Tarjetas del carrusel de servicios (2026-12-27): el nombre del servicio como antetítulo, su promesa
 * "de X a Y" como título (el mismo titular de su página, ya aprobado) y el enlace a su página.
 */
const SOLUCIONES = [
  {
    id: "informacion-y-visibilidad",
    icono: "tablero",
    antetitulo: "Información y visibilidad",
    titulo: "Del dato disperso a la decisión oportuna",
    lista: [
      "Integración de fuentes de información",
      "Consolidación y organización de datos",
      "Visualización de información para una visión más completa y oportuna",
    ],
    enlace: { etiqueta: "Conoce el servicio →", ruta: RUTAS.informacion },
  },
  {
    id: "seguimiento-y-control",
    icono: "verificacion",
    antetitulo: "Seguimiento y control",
    titulo: "De la palabra a la evidencia",
    lista: [
      "Automatización y seguimiento de procesos",
      "Registro y trazabilidad de actividades",
      "Verificación de información y evidencias",
    ],
    enlace: { etiqueta: "Conoce el servicio →", ruta: RUTAS.seguimiento },
  },
  {
    id: "analitica-e-inteligencia",
    icono: "tendencia",
    antetitulo: "Analítica e inteligencia",
    titulo: "Del informe de ayer a la alerta de mañana",
    lista: [
      "Análisis de información y tendencias",
      "Identificación de comportamientos y oportunidades",
      "Detección de alertas y apoyo a la anticipación de riesgos",
    ],
    enlace: { etiqueta: "Conoce el servicio →", ruta: RUTAS.analitica },
  },
  {
    id: "gestion-y-mejora",
    icono: "objetivo",
    antetitulo: "Gestión y mejora",
    titulo: "Del plan en el papel al plan en marcha",
    lista: [
      "Conexión entre objetivos e indicadores",
      "Análisis de resultados y desviaciones",
      "Gestión de decisiones y acciones de mejora",
    ],
    enlace: { etiqueta: "Conoce el servicio →", ruta: RUTAS.gestion },
  },
] as const;

export const INICIO = {
  hero: {
    titulo: [{ texto: "Inteligenc", cursiva: true }, { texto: "IA", cursiva: true, acento: true }, " al servicio de la Gestión"],
    bajada: "Gestión, tecnología e inteligencia para decidir a tiempo y lograr mejores resultados.",
    cta: CTA_PRINCIPAL,
    ctaSecundario: { etiqueta: "Método de trabajo", ruta: RUTAS.metodo },
    /** Equipo, drones en campo, operación en terreno y tablero: 3 s cada una. */
    imagenes: [
      { src: "/hero-background.webp", alt: "" },
      { src: "/verticals/agroindustria_gestion_campo.webp", alt: "" },
      { src: "/verticals/operaciones_campo_servicios_distribuidos.webp", alt: "" },
      { src: "/solutions/analitica_avanzada_machine_learning.webp", alt: "" },
    ],
    /** Cada pilar lleva a su frente en el home; en la fase 2 del ADR 0008, a su página. */
    pilares: SOLUCIONES.map((s) => ({ etiqueta: s.antetitulo, ruta: `#${s.id}` })),
  },

  /**
   * Solo lo que LATCON usa de verdad, y solo con el nombre: ningún logo de marca, porque su uso exige
   * autorización o licencia de socio. Sin Microsoft ni LoRaWAN (2026-12-12). Sin ESP32, Arduino ni Raspberry Pi
   * (2026-12-13): el hardware se reserva para la conversación comercial (ADR 0009).
   */
  tecnologias: {
    titulo: "Tecnologías con las que trabajamos",
    /** Agrupadas por tipo: nube y datos · desarrollo · móvil · drones. */
    items: [
      { nombre: "AWS" },
      { nombre: "Python" },
      { nombre: "Android" },
      { nombre: "iOS" },
      { nombre: "DJI" },
    ],
  },

  soluciones: {
    encabezado: {
      antetitulo: "Servicios",
      titulo: "Cuatro frentes para fortalecer la gestión",
      /**
       * Dice que el software lo desarrolla LATCON (2026-12-13), sin ofrecer páginas web corporativas.
       * 2026-12-27: la pregunta invita a buscarse en las tarjetas y deja claro que se empieza por un frente.
       */
      bajada:
        "¿Dónde se te complica más la gestión? Empieza por ese frente. Las apps, plataformas web y tableros que necesite los desarrollamos nosotros.",
    },
    tarjetas: SOLUCIONES,
  },

  pausa: {
    frase: ["Primero ", { texto: "entendemos", cursiva: true }, ", luego construimos"],
    imagen: { src: "/solutions/arquitectura_sistemas.webp", alt: "" },
  },

  /** Antes en /metodo, que se eliminó (ADR 0008). Las páginas de sector usan solo los nombres de etapa. */
  metodo: {
    encabezado: {
      antetitulo: "Método de trabajo",
      titulo: "Cuatro etapas, cada una con un entregable concreto",
      bajada: "No avanzamos a la siguiente hasta que la anterior genera claridad.",
    },
    etiquetaResultado: "Resultado",
    pasos: [
      {
        titulo: "Entendemos el contexto",
        texto:
          "Conversamos contigo para entender cómo funciona hoy la operación, dónde están las fricciones y qué decisiones necesitan mejor soporte.",
        resultado: "Claridad sobre el problema que realmente vale la pena resolver.",
      },
      {
        titulo: "Diseñamos la solución",
        texto: "Traducimos el diagnóstico en una propuesta concreta, para que veas la solución antes de invertir en desarrollarla.",
        resultado: "Una solución clara, validada y alineada con tu realidad.",
      },
      {
        titulo: "Construimos por etapas",
        texto:
          "Desarrollamos la solución con entregas parciales y validaciones continuas, enfocándonos primero en lo que más valor aporta.",
        resultado: "Solución parcial funcionando, validada con usuarios reales antes de la entrega final.",
      },
      {
        titulo: "Implementamos y escalamos",
        texto:
          "Acompañamos la puesta en marcha hasta que tu equipo la usa por su cuenta, y la llevamos a otras áreas, sedes o procesos cuando el resultado lo justifica.",
        resultado: "Una solución en uso en tu operación, lista para crecer con ella.",
      },
    ],
  },

  /** 8A: los tres pasos de lo que pasa después de contactarnos, dentro del cierre (ADR 0008). Sin foto ni numerales (2026-12-13). */
  cierre: {
    titulo: "¿Hablamos de tu operación?",
    texto: "Revisamos juntos cómo fluye tu operación y te damos una recomendación concreta, aunque no trabajes con nosotros.",
    pasos: ["Conversamos 30 minutos", "Identificamos oportunidades de mejora", "Te llevas una recomendación concreta"],
    cta: CTA_PRINCIPAL,
  },
} as const;

/** Cierre de las páginas interiores: es el cierre que tenía el home antes del ADR 0008. */
export const CIERRE_INTERIOR = {
  titulo: "Cada semana sin visibilidad tiene un costo. Averigüemos juntos si podemos ayudarte a reducirlo.",
  texto:
    "Agenda una sesión de diagnóstico de 30 minutos. Revisamos juntos cómo fluye tu operación, identificamos dónde se pierden datos, tiempo o decisiones — y te damos una recomendación concreta, aunque no trabajes con nosotros.",
  cta: CTA_PRINCIPAL,
  nota: "Sin discurso de ventas · Sin compromiso · 30 minutos",
} as const;
