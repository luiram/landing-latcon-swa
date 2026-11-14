import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { SECTORES_OVERVIEW } from "@/config/sitio/sectores";
import { metadatosPagina } from "@/lib/metadatos";

export const metadata = metadatosPagina({ ...SECTORES_OVERVIEW.metadatos, ruta: SECTORES_OVERVIEW.ruta });

/** /sectores (F9A, ADR 0008): cada sector con su foto, su línea y su recorrido. Los casos entran cuando existan (§2). */
export default function SectoresPage() {
  const { hero, tarjetas, cierre } = SECTORES_OVERVIEW;
  return (
    <LayoutPagina ruta={SECTORES_OVERVIEW.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta {...hero} />
      <GridDeTarjetas id="sectores" variante="full" columnas={2} densidad="normal" fondo="degradado" tarjetas={tarjetas} />
      <BandaCTA variante="full" {...cierre} />
    </LayoutPagina>
  );
}
