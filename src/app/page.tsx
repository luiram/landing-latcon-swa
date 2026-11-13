import type { Metadata } from "next";
import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { BandaImagen } from "@/components/sections/BandaImagen";
import { FranjaLogos } from "@/components/sections/FranjaLogos";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { Timeline } from "@/components/sections/Timeline";
import { INICIO } from "@/config/sitio/inicio";
import { PrefetchAgenda } from "@/features/booking/PrefetchAgenda";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Home (ADR 0008): hero con secuencia de imágenes, tecnologías, cuatro frentes de soluciones,
 * una pausa visual, el método de trabajo y un cierre con los tres pasos de lo que pasa después.
 * Fondos como Datatonic: oscuro → blanco → degradado → imagen → tinte → tarjeta naranja → footer oscuro.
 */
export default function Home() {
  const { hero, tecnologias, soluciones, pausa, metodo, cierre } = INICIO;

  return (
    <LayoutPagina ruta="/">
      <PrefetchAgenda />
      <Hero variante="compact" {...hero} />
      <FranjaLogos id="tecnologias" {...tecnologias} />
      <GridDeTarjetas id="soluciones" variante="compact" columnas={2} densidad="normal" fondo="degradado" {...soluciones} />
      <BandaImagen {...pausa} />
      <Timeline
        id="metodo"
        variante="full"
        giro
        fondo="acento"
        encabezado={metodo.encabezado}
        pasos={metodo.pasos}
        etiquetaResultado={metodo.etiquetaResultado}
      />
      <BandaCTA {...cierre} />
    </LayoutPagina>
  );
}
