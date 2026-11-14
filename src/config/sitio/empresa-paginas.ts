/**
 * Contenido de /agenda, /nosotros y /desarrollo-a-la-medida.
 * Fuente: docs/contenido-sitio.md §5 y §6 (/metodo se eliminó en el ADR 0008). Solo en español hasta la fase de traducción (ADR 0004).
 * Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import { CTA_PRINCIPAL, RUTAS, frente, type IdFrente } from "./mapa";
import { CIERRE_INTERIOR } from "./inicio";

const irA = (id: IdFrente) => ({ etiqueta: `${frente(id).nombre} →`, ruta: frente(id).ruta });

/** /agenda: qué esperar de la sesión, debajo del formulario (auditoría del paso 8a). Solo hechos confirmados. */
export const AGENDA = {
  queEsperar: {
    encabezado: {
      antetitulo: "Qué esperar",
      titulo: "Treinta minutos para saber por dónde empezar",
      bajada: CIERRE_INTERIOR.nota,
    },
    tarjetas: [
      {
        antetitulo: "Antes",
        titulo: "Confirmación por correo",
        texto: "Al terminar la reserva recibes la confirmación por correo. La sesión es por videollamada en Google Meet.",
      },
      {
        antetitulo: "Durante",
        titulo: "Revisamos tu operación",
        texto: "Revisamos juntos cómo fluye tu operación e identificamos dónde se pierden datos, tiempo o decisiones.",
      },
      {
        antetitulo: "Al final",
        titulo: "Una recomendación concreta",
        texto:
          "Te decimos por dónde empezar y qué sigue, aunque la respuesta sea que todavía no necesitas lo que viniste a pedir, y aunque no trabajes con nosotros.",
      },
    ],
  },
};

/** /nosotros: bajada nueva y los tres socios sin años (§6). */
export const NOSOTROS = {
  ruta: RUTAS.nosotros,
  metadatos: {
    titulo: "Nosotros: consultoría en operaciones y tecnología",
    descripcion: "Ingeniería de operaciones, desarrollo propio y gestión por resultados, como un solo equipo que acompaña desde el indicador hasta el sistema.",
  },
  hero: {
    antetitulo: "Nosotros",
    titulo: "El equipo que entiende tu operación y construye la solución",
    bajada:
      "Ingeniería de operaciones, desarrollo propio y gestión por resultados, trabajando como un solo equipo desde el diagnóstico hasta la implementación. Definimos qué medir y después lo construimos — por eso el indicador no se queda en el papel.",
    cta: CTA_PRINCIPAL,
  },
  socios: [
    {
      titulo: "Luis Ramírez",
      antetitulo: "Operación · Datos · Arquitectura",
      texto:
        "Ingeniero industrial. Automatización de procesos de información, analítica de datos e implementación de modelos de IA en logística, agroindustria y educación.",
    },
    {
      titulo: "John Ramírez",
      antetitulo: "Desarrollo · IA · Cloud",
      texto:
        "Desarrollo de aplicaciones, machine learning, visión computacional y sistemas multiagente en la nube. Implementación en petróleo, gas y energía.",
    },
    {
      titulo: "César Ramírez",
      antetitulo: "Estrategia · Resultados",
      texto: "Implementación de estrategias operativas y gestión por resultados en distribución, telecomunicaciones y ventas.",
    },
  ],
  cierre: CIERRE_INTERIOR,
};

/** /desarrollo-a-la-medida: capacidades por frente (ADR 0008). Solo texto hasta tener capturas propias (§9). */
export const DESARROLLO = {
  ruta: RUTAS.desarrollo,
  metadatos: {
    titulo: "Lo que construimos: software a la medida",
    descripcion: "Aplicaciones sin conexión, plataformas multi-tenant, tableros, visión por computador, modelos predictivos y agentes.",
  },
  hero: {
    antetitulo: "Lo que construimos",
    titulo: "Lo que construimos en cada frente",
    bajada:
      "No somos una agencia que recibe especificaciones ni una consultora que entrega recomendaciones. El mismo equipo que entiende tu operación es el que escribe el código — y por eso una solución se puede construir completa con un solo interlocutor.",
    cta: CTA_PRINCIPAL,
  },
  capacidades: [
    {
      titulo: "Capturar",
      lista: [
        "Aplicaciones móviles que funcionan sin conexión y sincronizan al recuperar señal",
        "Captura georreferenciada de parcelas y activos",
        "Integración con sensores y equipos en campo",
      ],
      enlace: irA("informacion"),
    },
    {
      titulo: "Ver",
      lista: [
        "Plataformas multi-tenant con control de acceso, roles y auditoría",
        "Tableros conectados a la fuente, sin consolidación manual",
        "Integración entre sistemas que hoy no se hablan",
      ],
      enlace: irA("seguimiento"),
    },
    {
      titulo: "Decidir",
      lista: [
        "Visión por computador para conteo y detección en campo",
        "Modelos predictivos sobre operación real",
        "Agentes y sistemas multiagente",
      ],
      enlace: irA("analitica"),
    },
  ],
  cierre: {
    titulo: "Lo que construimos se te transfiere.",
    texto: "Sin dependencia del proveedor.",
    cta: CTA_PRINCIPAL,
  },
};
