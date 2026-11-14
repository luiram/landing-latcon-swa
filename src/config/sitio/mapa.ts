/**
 * Mapa del sitio: única fuente de rutas y etiquetas de navegación.
 * Lo consumen el header, el footer, el breadcrumb y sitemap.xml.
 * Desde el ADR 0008 las soluciones son cuatro frentes (sin escalera) y drones.
 * Solo en español hasta la fase de traducción (ADR 0004).
 */
import type { NombreIcono } from "@/components/ui/Icono";
import type { EnlaceNav, EntradaMenu, GrupoNav, PaginaMapa } from "@/lib/navegacion";

export const RUTAS = {
  inicio: "/",
  sectores: "/sectores",
  energia: "/sectores/energia-petroleo-gas",
  agroindustria: "/sectores/agroindustria",
  avicultura: "/sectores/avicultura",
  floricultura: "/sectores/floricultura",
  soluciones: "/soluciones",
  informacion: "/soluciones/informacion-y-visibilidad",
  seguimiento: "/soluciones/seguimiento-y-control",
  analitica: "/soluciones/analitica-e-inteligencia",
  gestion: "/soluciones/gestion-y-mejora",
  drones: "/soluciones/drones",
  desarrollo: "/desarrollo-a-la-medida",
  /** El método vive en el home desde el ADR 0008: ya no hay página /metodo. */
  metodo: "/#metodo",
  nosotros: "/nosotros",
  agenda: "/agenda",
  recursos: "/recursos",
  privacidad: "/privacidad",
  tratamientoDatos: "/tratamiento-de-datos",
} as const;

export type IdFrente = "informacion" | "seguimiento" | "analitica" | "gestion";

export type Frente = {
  id: IdFrente;
  nombre: string;
  ruta: string;
  icono: NombreIcono;
  /** Una línea: las tres capacidades en corto. */
  frase: string;
  /** Ilustrativa hasta tener material propio. */
  imagen: string;
};

/** Los cuatro frentes de soluciones, en el orden del home (ADR 0008). */
export const FRENTES: readonly Frente[] = [
  {
    id: "informacion",
    nombre: "Información y visibilidad",
    ruta: RUTAS.informacion,
    icono: "tablero",
    frase: "Integración, consolidación y visualización",
    imagen: "/solutions/arquitectura_sistemas.webp",
  },
  {
    id: "seguimiento",
    nombre: "Seguimiento y control",
    ruta: RUTAS.seguimiento,
    icono: "verificacion",
    frase: "Procesos, trazabilidad y evidencias",
    imagen: "/verticals/operaciones_campo_servicios_distribuidos.webp",
  },
  {
    id: "analitica",
    nombre: "Analítica e inteligencia",
    ruta: RUTAS.analitica,
    icono: "tendencia",
    frase: "Tendencias, oportunidades y alertas",
    imagen: "/solutions/analitica_avanzada_machine_learning.webp",
  },
  {
    id: "gestion",
    nombre: "Gestión y mejora",
    ruta: RUTAS.gestion,
    icono: "objetivo",
    frase: "Objetivos, desviaciones y acciones",
    imagen: "/verticals/entornos_alta_carga_manual_informacion.webp",
  },
];

export function frente(id: IdFrente): Frente {
  return FRENTES.find((f) => f.id === id)!;
}

/** Sectores con lo que necesita el desplegable (M1): ícono, una línea y foto. */
export const SECTORES: readonly EnlaceNav[] = [
  {
    etiqueta: "Energía, petróleo y gas",
    ruta: RUTAS.energia,
    icono: "energia",
    descripcion: "Eventos de operación e indicadores comparables entre campos",
    imagen: "/verticals/operaciones_campo_servicios_distribuidos.webp",
  },
  {
    etiqueta: "Agroindustria",
    ruta: RUTAS.agroindustria,
    icono: "agro",
    descripcion: "Captura en campo, trazabilidad y automatización de riego",
    imagen: "/verticals/agroindustria_gestion_campo.webp",
  },
  {
    etiqueta: "Avicultura",
    ruta: RUTAS.avicultura,
    icono: "avicultura",
    descripcion: "Indicadores de lote capturados donde ocurren",
    imagen: "/verticals/entornos_alta_carga_manual_informacion.webp",
  },
  {
    etiqueta: "Floricultura",
    ruta: RUTAS.floricultura,
    icono: "flores",
    descripcion: "Condiciones de invernadero y productividad por unidad de cultivo",
    imagen: "/verticals/transicion_herramientas_a_plataforma.webp",
  },
];

const DRONES_NAV: EnlaceNav = {
  etiqueta: "Drones",
  ruta: RUTAS.drones,
  icono: "mapa",
  descripcion: "Monitoreo multiespectral y mapeo con equipos DJI",
  imagen: "/verticals/agroindustria_gestion_campo.webp",
};

/** Frentes y drones con lo que necesita el desplegable (M1). */
export const SOLUCIONES_NAV: readonly EnlaceNav[] = [
  ...FRENTES.map((f) => ({ etiqueta: f.nombre, ruta: f.ruta, icono: f.icono, descripcion: f.frase, imagen: f.imagen })),
  DRONES_NAV,
];

/** Lleva a /agenda: es el único destino de contacto del sitio. Texto cambiado en el ADR 0008. */
export const CTA_PRINCIPAL: EnlaceNav = { etiqueta: "Contáctanos", ruta: RUTAS.agenda };

/** Menú principal: Sectores · Soluciones · Nosotros (ADR 0008, menú M1). Recursos queda fuera hasta definir su cadencia. */
export const MENU: readonly EntradaMenu[] = [
  {
    tipo: "desplegable",
    id: "sectores",
    etiqueta: "Sectores",
    grupos: [{ titulo: "Sectores", enlaces: SECTORES }],
    pie: [
      { etiqueta: "Ver todos los sectores", ruta: RUTAS.sectores },
      { etiqueta: "Ver soluciones", ruta: RUTAS.soluciones },
    ],
  },
  {
    tipo: "desplegable",
    id: "soluciones",
    etiqueta: "Soluciones",
    grupos: [{ titulo: "Soluciones", enlaces: SOLUCIONES_NAV }],
    pie: [
      { etiqueta: "Ver todas las soluciones", ruta: RUTAS.soluciones },
      { etiqueta: "Lo que construimos", ruta: RUTAS.desarrollo },
    ],
  },
  { tipo: "enlace", etiqueta: "Nosotros", ruta: RUTAS.nosotros },
];

const soloEnlace = ({ etiqueta, ruta }: EnlaceNav): EnlaceNav => ({ etiqueta, ruta });

/** Columnas de navegación del footer. */
export const COLUMNAS_FOOTER: readonly GrupoNav[] = [
  { titulo: "Sectores", enlaces: SECTORES.map(soloEnlace) },
  { titulo: "Soluciones", enlaces: SOLUCIONES_NAV.map(soloEnlace) },
  {
    titulo: "Empresa",
    enlaces: [
      { etiqueta: "Método de trabajo", ruta: RUTAS.metodo },
      { etiqueta: "Nosotros", ruta: RUTAS.nosotros },
      { etiqueta: "Lo que construimos", ruta: RUTAS.desarrollo },
      { etiqueta: "Agenda", ruta: RUTAS.agenda },
    ],
  },
];

export const ENLACES_LEGALES: readonly EnlaceNav[] = [
  { etiqueta: "Privacidad", ruta: RUTAS.privacidad },
  { etiqueta: "Política de tratamiento de datos", ruta: RUTAS.tratamientoDatos },
];

/** Registro de páginas para el breadcrumb: etiqueta y página padre. */
export const PAGINAS: Readonly<Record<string, PaginaMapa>> = {
  [RUTAS.inicio]: { etiqueta: "Inicio" },
  [RUTAS.sectores]: { etiqueta: "Sectores", padre: RUTAS.inicio },
  ...Object.fromEntries(SECTORES.map((s) => [s.ruta, { etiqueta: s.etiqueta, padre: RUTAS.sectores }])),
  [RUTAS.soluciones]: { etiqueta: "Soluciones", padre: RUTAS.inicio },
  ...Object.fromEntries(FRENTES.map((f) => [f.ruta, { etiqueta: f.nombre, padre: RUTAS.soluciones }])),
  [RUTAS.drones]: { etiqueta: "Drones", padre: RUTAS.soluciones },
  [RUTAS.desarrollo]: { etiqueta: "Lo que construimos", padre: RUTAS.inicio },
  [RUTAS.nosotros]: { etiqueta: "Nosotros", padre: RUTAS.inicio },
  [RUTAS.agenda]: { etiqueta: "Agenda", padre: RUTAS.inicio },
  [RUTAS.recursos]: { etiqueta: "Recursos", padre: RUTAS.inicio },
  [RUTAS.privacidad]: { etiqueta: "Privacidad", padre: RUTAS.inicio },
  [RUTAS.tratamientoDatos]: { etiqueta: "Tratamiento de datos", padre: RUTAS.inicio },
};

/** Registradas en el mapa pero sin página todavía: quedan fuera de sitemap.xml (paso 6: /recursos). */
export const PAGINAS_SIN_PUBLICAR: readonly string[] = [RUTAS.recursos];
