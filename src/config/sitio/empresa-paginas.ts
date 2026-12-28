/**
 * Contenido de /agenda y /nosotros (/desarrollo-a-la-medida se eliminó el 2026-11-14).
 * Fuente: docs/contenido-sitio.md §5 y §6 (/metodo se eliminó en el ADR 0008). Solo en español hasta la fase de traducción (ADR 0004).
 * Sin cifras, casos ni clientes (reglas 6 y 7).
 */
import { CTA_PRINCIPAL, RUTAS } from "./mapa";
import { CIERRE_INTERIOR } from "./inicio";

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
