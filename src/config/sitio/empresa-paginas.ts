/**
 * Contenido de /agenda y /nosotros (/desarrollo-a-la-medida se eliminó el 2026-11-14).
 * Fuente: docs/contenido-sitio.md §5 y §6 (/metodo se eliminó en el ADR 0008). Solo en español hasta la fase de traducción (ADR 0004).
 * Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import { CTA_PRINCIPAL, RUTAS } from "./mapa";
import { CIERRE_INTERIOR } from "./inicio";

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
