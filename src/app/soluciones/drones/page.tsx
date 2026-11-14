import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { ListaEnlaces } from "@/components/sections/ListaEnlaces";
import { TextoConImagen } from "@/components/sections/TextoConImagen";
import { Timeline } from "@/components/sections/Timeline";
import { DRONES } from "@/config/sitio/soluciones";
import { metadatosPagina } from "@/lib/metadatos";

export const metadata = metadatosPagina({ ...DRONES.metadatos, ruta: DRONES.ruta });

/** /soluciones/drones: el módulo del brief (docs/brief-drones.md), enlazado desde Información y visibilidad (F5A, ADR 0008). */
export default function DronesPage() {
  const { hero, posicionamiento, frentes, comoTrabajamos, otros, cierre } = DRONES;
  return (
    <LayoutPagina ruta={DRONES.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta {...hero} />
      <TextoConImagen id="enfoque" variante="full" bloques={posicionamiento} />
      <GridDeTarjetas id="que-construimos" variante="full" columnas={2} fondo="degradado" {...frentes} />
      <Timeline id="como-trabajamos" variante="full" {...comoTrabajamos} />
      <ListaEnlaces id="otros-frentes" {...otros} />
      <BandaCTA variante="full" {...cierre} />
    </LayoutPagina>
  );
}
