import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { TarjetasConDetalle } from "@/components/sections/TarjetasConDetalle";
import { SOLUCIONES_OVERVIEW } from "@/config/sitio/soluciones";
import { metadatosPagina } from "@/lib/metadatos";

export const metadata = metadatosPagina({ ...SOLUCIONES_OVERVIEW.metadatos, ruta: SOLUCIONES_OVERVIEW.ruta });

/** /soluciones (F6A, modelo Xmartlabs, ADR 0008): los cuatro frentes con sus capacidades; después, drones y lo que construimos. */
export default function SolucionesPage() {
  const { hero, filas, extra, cierre } = SOLUCIONES_OVERVIEW;
  return (
    <LayoutPagina ruta={SOLUCIONES_OVERVIEW.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta {...hero} />
      <TarjetasConDetalle id="frentes" numerado filas={filas} fondo="degradado" />
      <GridDeTarjetas id="mas" variante="full" columnas={2} densidad="normal" tarjetas={extra.tarjetas} />
      <BandaCTA variante="full" {...cierre} />
    </LayoutPagina>
  );
}
