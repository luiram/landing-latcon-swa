import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { PreguntasRespuestas } from "@/components/sections/PreguntasRespuestas";
import { COMUN_FRENTE, DRONES } from "@/config/sitio/soluciones";
import { metadatosPagina } from "@/lib/metadatos";

export const metadata = metadatosPagina({ ...DRONES.metadatos, ruta: DRONES.ruta });

/**
 * /soluciones/drones: el módulo del brief (docs/brief-drones.md), enlazado desde Información y visibilidad (F5A, ADR 0008).
 * Misma estructura que las páginas de frente (2026-12-13): hero · dónde estás · qué incluye · cierre, con el cierre propio del brief.
 */
export default function DronesPage() {
  const { hero, preguntas, incluye, tarjetas, cierre } = DRONES;
  const t = COMUN_FRENTE;
  return (
    <LayoutPagina ruta={DRONES.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta {...hero} />
      <PreguntasRespuestas id="preguntas" encabezado={t.preguntas} texto={preguntas.texto} preguntas={preguntas.items} />
      <GridDeTarjetas id="que-incluye" variante="full" columnas={3} fondo="degradado" encabezado={{ antetitulo: t.incluye.antetitulo, titulo: incluye }} tarjetas={tarjetas} />
      <BandaCTA variante="full" {...cierre} />
    </LayoutPagina>
  );
}
