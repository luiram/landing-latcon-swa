import Link from "next/link";
import { Fragment } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Encabezado, type DatosEncabezado } from "@/components/piezas/Encabezado";
import { Icono, type NombreIcono } from "@/components/ui/Icono";
import type { EnlaceNav } from "@/lib/navegacion";
import { Seccion, type Fondo } from "./Seccion";

export type DatosEtapa = {
  /** Nombre corto del área: "Campo", "Lote y parcela". */
  area: string;
  titulo: string;
  texto: string;
  icono: NombreIcono;
  /** Páginas que intervienen en esta área, como etiquetas con enlace. */
  etiquetas: readonly (EnlaceNav & { icono?: NombreIcono })[];
};

type RecorridoProps = {
  encabezado: DatosEncabezado;
  etapas: readonly DatosEtapa[];
  fondo?: Fondo;
  id?: string;
};

/**
 * Las áreas de una operación en orden, unidas por una línea, cada una con lo que se hace ahí y las etiquetas
 * de las páginas que intervienen (S2, modelo Datatonic, ADR 0008). Sin etapas no se muestra. No tiene variantes.
 */
export function Recorrido({ encabezado, etapas, fondo, id }: RecorridoProps) {
  if (etapas.length === 0) return null;
  return (
    <Seccion id={id} variante="full" fondo={fondo}>
      <Reveal>
        <Encabezado {...encabezado} rol="heading-lg" alineacion="centro" />
      </Reveal>

      <ol className="mt-10 hidden items-center gap-3 text-body-sm font-semibold text-text-muted md:flex" aria-hidden>
        {etapas.map((e, i) => (
          <Fragment key={e.area}>
            {i > 0 ? <li className="h-0.5 flex-1 bg-linear-to-r from-accent to-accent/15" /> : null}
            <li>{e.area}</li>
          </Fragment>
        ))}
      </ol>

      <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {etapas.map((e, i) => (
          <Reveal key={e.area} as="li" delay={0.06 + i * 0.06} y={14} className="@container flex flex-col rounded-card bg-bg-panel p-6 shadow-card">
            <div className="flex flex-col items-start gap-3 @[13rem]:flex-row @[13rem]:items-center @[13rem]:justify-between">
              <Icono nombre={e.icono} />
              {/* La etiqueta va en una sola línea (13 caracteres o menos por convención): al lado del ícono si la
                tarjeta la deja caber (13rem de ancho interior), debajo en las tarjetas angostas de 1024 a 1100 px. */}
              <span className="whitespace-nowrap text-caption font-semibold uppercase tracking-label text-accent-text">
                {String(i + 1).padStart(2, "0")} · {e.area}
              </span>
            </div>
            <h3 className="mt-5 text-title-sm leading-title font-semibold tracking-title text-text-primary">{e.titulo}</h3>
            <p className="mt-2 flex-1 text-body-sm leading-body text-text-muted">{e.texto}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {e.etiquetas.map((et) => (
                <li key={et.ruta}>
                  <Link
                    href={et.ruta}
                    className="inline-flex min-h-8 items-center rounded-pill sm:min-h-6 bg-bg-accent-soft px-3 py-1 text-caption font-semibold text-accent-text transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {et.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Seccion>
  );
}
