import { notFound } from "next/navigation";
import { LayoutPagina } from "@/components/layout/LayoutPagina";
import { BandaCTA } from "@/components/sections/BandaCTA";
import { GridDeTarjetas } from "@/components/sections/GridDeTarjetas";
import { Hero } from "@/components/sections/Hero";
import { ListaEnlaces } from "@/components/sections/ListaEnlaces";
import { PreguntasRespuestas } from "@/components/sections/PreguntasRespuestas";
import { CTA_PRINCIPAL, FRENTES } from "@/config/sitio/mapa";
import { COMUN_FRENTE, FRENTES_PAGINAS, otrosFrentes } from "@/config/sitio/soluciones";
import { metadatosPagina } from "@/lib/metadatos";

type Parametros = { params: Promise<{ frente: string }> };

/** Solo las cuatro páginas de frente. Drones tiene su propia página. */
export const dynamicParams = false;

const slugDe = (ruta: string) => ruta.split("/").at(-1)!;
const frenteDe = (slug: string) => FRENTES.find((f) => slugDe(f.ruta) === slug);

export function generateStaticParams() {
  return FRENTES.map((f) => ({ frente: slugDe(f.ruta) }));
}

export async function generateMetadata({ params }: Parametros) {
  const f = frenteDe((await params).frente);
  if (!f) return {};
  const pagina = FRENTES_PAGINAS.find((p) => p.id === f.id)!;
  return metadatosPagina({ ...pagina.metadatos, ruta: f.ruta });
}

/**
 * Página de frente (F2D, modelo Tryolabs, ADR 0008), igual en los cuatro:
 * hero en tarjeta · las preguntas que nos hacen · qué incluye (6 tarjetas) · otros frentes · cierre. Sin banda del método (2026-11-14).
 */
export default async function FrentePage({ params }: Parametros) {
  const f = frenteDe((await params).frente);
  if (!f) notFound();
  const { hero, preguntas, incluye, tarjetas, otros } = FRENTES_PAGINAS.find((p) => p.id === f.id)!;
  const t = COMUN_FRENTE;

  return (
    <LayoutPagina ruta={f.ruta} aRasDelFooter>
      <Hero variante="full" tarjeta antetitulo={f.nombre} titulo={hero.titulo} bajada={hero.bajada} cta={CTA_PRINCIPAL} icono={f.icono} />
      <PreguntasRespuestas id="preguntas" encabezado={t.preguntas} texto={preguntas.texto} preguntas={preguntas.items} />
      <GridDeTarjetas id="que-incluye" variante="full" columnas={3} fondo="degradado" encabezado={{ antetitulo: t.incluye.antetitulo, titulo: incluye }} tarjetas={tarjetas} />
      <ListaEnlaces
        id="otros-frentes"
        encabezado={{ antetitulo: t.otros.antetitulo, titulo: otros.titulo }}
        texto={otros.texto}
        items={otrosFrentes(f.id)}
      />
      <BandaCTA variante="full" {...t.cierre} />
    </LayoutPagina>
  );
}
