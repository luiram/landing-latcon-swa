import { Reveal } from "@/components/motion/Reveal";
import { Seccion } from "./Seccion";

export type DatosLogo = {
  nombre: string;
  /** SVG de una sola tinta; se usa como máscara y toma el color del token. Sin logo, solo el nombre. */
  logo?: string;
};

type FranjaLogosProps = {
  items: readonly DatosLogo[];
  /** Rótulo corto sobre la franja. */
  titulo?: string;
  id?: string;
};

/**
 * Franja de logos en gris (ADR 0008). No sabe si son tecnologías, socios o certificaciones.
 * Sin elementos no se muestra. Es la misma en el home y en interiores: no tiene variantes (ADR 0003).
 */
export function FranjaLogos({ items, titulo, id }: FranjaLogosProps) {
  if (items.length === 0) return null;
  return (
    <Seccion id={id} etiqueta={titulo} className="py-10 sm:py-12 lg:py-12">
      <Reveal>
        {titulo ? (
          <p className="text-center text-label font-semibold uppercase tracking-eyebrow text-text-muted">{titulo}</p>
        ) : null}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-9 gap-y-5 sm:gap-x-11">
          {items.map((item) => (
            <li key={item.nombre} className="flex items-center gap-2.5 text-body-sm font-semibold text-text-muted">
              {item.logo ? (
                <span
                  className="logo-mascara block size-6 bg-text-muted"
                  style={{ "--logo": `url(${item.logo})` } as React.CSSProperties}
                  aria-hidden
                />
              ) : null}
              {item.nombre}
            </li>
          ))}
        </ul>
      </Reveal>
    </Seccion>
  );
}
