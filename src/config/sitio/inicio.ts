/**
 * Contenido del home. Fuente: docs/contenido-sitio.md §1, rehecho en el ADR 0008 (2026-11-13):
 * sin escalera, cuatro frentes de soluciones, método con sus cuatro etapas y franja de tecnologías.
 * Solo en español hasta la fase de traducción (ADR 0004).
 * Sin cifras, sin casos y sin nombres de clientes (reglas 6 y 7 de CLAUDE.md).
 */
import { CTA_PRINCIPAL, RUTAS } from "./mapa";

const SOLUCIONES = [
  {
    id: "informacion-y-visibilidad",
    icono: "tablero",
    titulo: "Información y visibilidad",
    lista: [
      "Integración de fuentes de información",
      "Consolidación y organización de datos",
      "Visualización de información para una visión más completa y oportuna",
    ],
  },
  {
    id: "seguimiento-y-control",
    icono: "verificacion",
    titulo: "Seguimiento y control",
    lista: [
      "Seguimiento de procesos y compromisos",
      "Registro y trazabilidad de actividades",
      "Verificación de información y evidencias",
    ],
  },
  {
    id: "analitica-e-inteligencia",
    icono: "tendencia",
    titulo: "Analítica e inteligencia",
    lista: [
      "Análisis de información y tendencias",
      "Identificación de comportamientos y oportunidades",
      "Detección de alertas y apoyo a la anticipación de riesgos",
    ],
  },
  {
    id: "gestion-y-mejora",
    icono: "objetivo",
    titulo: "Gestión y mejora",
    lista: [
      "Conexión entre objetivos e indicadores",
      "Análisis de resultados y desviaciones",
      "Gestión de decisiones y acciones de mejora",
    ],
  },
] as const;

export const INICIO = {
  hero: {
    titulo: [{ texto: "Inteligenc", cursiva: true }, { texto: "IA", cursiva: true, acento: true }, " al servicio de la Gestión"],
    bajada: "Gestión, tecnología e inteligencia para fortalecer la operación y los resultados.",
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
    pilares: SOLUCIONES.map((s) => ({ etiqueta: s.titulo, ruta: `#${s.id}` })),
  },

  /** Solo lo que LATCON usa de verdad. Microsoft y LoRaWAN van sin su logo: su uso exige licencia de socio. */
  tecnologias: {
    titulo: "Tecnologías con las que trabajamos",
    /** Agrupadas por tipo: nube y datos · desarrollo · móvil · IoT · drones. */
    items: [
      { nombre: "Microsoft Azure", logo: "/logos/tecnologias/nube.svg" },
      { nombre: "AWS", logo: "/logos/tecnologias/aws.svg", logoEsNombre: true },
      { nombre: "Microsoft Fabric", logo: "/logos/tecnologias/capas.svg" },
      { nombre: "Python", logo: "/logos/tecnologias/python.svg" },
      { nombre: "Android", logo: "/logos/tecnologias/android.svg" },
      { nombre: "iOS", logo: "/logos/tecnologias/ios.svg", logoEsNombre: true },
      { nombre: "ESP32", logo: "/logos/tecnologias/espressif.svg" },
      { nombre: "Arduino", logo: "/logos/tecnologias/arduino.svg" },
      { nombre: "Raspberry Pi", logo: "/logos/tecnologias/raspberrypi.svg" },
      { nombre: "LoRaWAN", logo: "/logos/tecnologias/antena.svg" },
      { nombre: "DJI", logo: "/logos/tecnologias/dji.svg" },
    ],
  },

  soluciones: {
    encabezado: {
      antetitulo: "Soluciones",
      titulo: "Cuatro frentes para fortalecer la gestión",
      bajada: "Cada uno resuelve una parte de la gestión. Empezamos por el que más pesa hoy en tu operación.",
    },
    tarjetas: SOLUCIONES,
  },

  pausa: {
    frase: ["Primero ", { texto: "entendemos", cursiva: true }, ", luego construimos"],
    imagen: { src: "/solutions/arquitectura_sistemas.webp", alt: "" },
  },

  /** Antes en /metodo, que se eliminó (ADR 0008). Las páginas de sector usan solo los nombres de etapa y el enlace. */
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
        titulo: "Implementamos y ajustamos",
        texto:
          "Acompañamos la puesta en marcha y los ajustes necesarios para que la solución empiece a usarse bien y genere resultados desde el inicio.",
        resultado: "Una solución funcionando en contexto real, con adopción y trazabilidad.",
      },
    ],
    enlace: { etiqueta: "Ver el método de trabajo →", ruta: RUTAS.metodo },
  },

  /** 8A: los tres pasos de lo que pasa después de contactarnos, dentro del cierre (ADR 0008). */
  cierre: {
    titulo: "¿Hablamos de tu operación?",
    texto: "Revisamos juntos cómo fluye tu operación y te damos una recomendación concreta, aunque no trabajes con nosotros.",
    pasos: ["Conversamos 30 minutos", "Identificamos oportunidades de mejora", "Te llevas una recomendación concreta"],
    cta: CTA_PRINCIPAL,
    imagen: { src: "/hero-background.webp", alt: "Equipo revisando información en un portátil" },
  },
} as const;

/** Cierre de las páginas interiores: es el cierre que tenía el home antes del ADR 0008. */
export const CIERRE_INTERIOR = {
  titulo: "Cada semana sin visibilidad tiene un costo. Averigüemos juntos si podemos ayudarte a reducirlo.",
  texto:
    "Agenda una sesión de diagnóstico de 30 minutos. Revisamos juntos cómo fluye tu operación, identificamos dónde se pierden datos, tiempo o decisiones — y te damos una recomendación concreta, aunque no trabajes con nosotros.",
  cta: CTA_PRINCIPAL,
  nota: "Sin pitch de ventas · Sin compromiso · 30 minutos",
} as const;
