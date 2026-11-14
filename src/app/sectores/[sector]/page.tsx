import { notFound } from "next/navigation";
import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { FranjaPrueba } from "@/components/sections/FranjaPrueba";
import { Hero } from "@/components/sections/Hero";
import { Recorrido } from "@/components/sections/Recorrido";
import { TextoConImagen } from "@/components/sections/TextoConImagen";
import { Timeline } from "@/components/sections/Timeline";
import { COMUN_SECTOR, SECTORES_PAGINAS } from "@/config/sitio/sectores";
import { metadatosPagina } from "@/lib/metadatos";

type Parametros = { params: Promise<{ sector: string }> };

/** Solo existen los sectores del contenido: cualquier otra ruta es 404 en el export estático. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SECTORES_PAGINAS.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: Parametros) {
  const { sector } = await params;
  const pagina = SECTORES_PAGINAS.find((s) => s.slug === sector);
  return pagina ? metadatosPagina({ ...pagina.metadatos, ruta: pagina.ruta }) : {};
}

/**
 * Página de sector (S2, modelo Datatonic, ADR 0008), igual en los cuatro: hero en tarjeta · lo que solemos oír ·
 * recorrido por las áreas de la operación, cada una con los frentes que intervienen · método · cierre.
 */
export default async function SectorPage({ params }: Parametros) {
  const { sector } = await params;
  const pagina = SECTORES_PAGINAS.find((s) => s.slug === sector);
  if (!pagina) notFound();
  const { hero, dolor, recorrido, casos, cierre } = pagina;

  return (
    <LayoutPagina ruta={pagina.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta {...hero} />
      {dolor ? <TextoConImagen id="el-problema" variante="full" {...dolor} /> : null}
      <Recorrido
        id="recorrido"
        encabezado={{ antetitulo: COMUN_SECTOR.recorrido.antetitulo, titulo: recorrido.titulo }}
        etapas={recorrido.etapas}
        fondo="degradado"
      />
      <FranjaPrueba id="casos" variante="full" items={casos} />
      <Timeline id="metodo" variante="compact" {...COMUN_SECTOR.metodo} />
      <BandaCTA variante="full" {...cierre} cta={COMUN_SECTOR.cta} />
    </LayoutPagina>
  );
}
