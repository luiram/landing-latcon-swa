import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { Seccion } from "./Seccion";

export type DatosLogo = {
  nombre: string;
  /** SVG de una sola tinta; se usa como máscara y toma el color del token. Sin logo, solo el nombre. */
  logo?: string;
  /** El logo ya es la palabra (AWS, iOS): se muestra más ancho y el nombre queda solo para lectores de pantalla. */
  logoEsNombre?: boolean;
};

type FranjaLogosProps = {
  items: readonly DatosLogo[];
  /** Rótulo corto sobre la franja. */
  titulo?: string;
  id?: string;
};

/**
 * Franja de logos en gris dentro de una caja con borde, en carrusel continuo hacia la izquierda
 * (como Wizeline, ADR 0008). Se detiene al pasar el cursor; con "reducir movimiento" queda quieta
 * y en varias filas. No sabe si son tecnologías, socios o certificaciones. Sin elementos no se muestra.
 * Es la misma en el home y en interiores: no tiene variantes (ADR 0003).
 */
export function FranjaLogos({ items, titulo, id }: FranjaLogosProps) {
  if (items.length === 0) return null;
  return (
    <Seccion id={id} etiqueta={titulo} className="py-10 sm:py-12 lg:py-12">
      <Reveal>
        {titulo ? (
          <p className="text-center text-label font-semibold uppercase tracking-eyebrow text-text-muted">{titulo}</p>
        ) : null}
        <div className="mt-6 rounded-card border border-border-subtle bg-bg-panel py-5">
          <div className="borde-difuso overflow-hidden motion-reduce:[mask-image:none]">
            <div className="carrusel flex w-max motion-reduce:w-full">
              <Lista items={items} />
              <Lista items={items} copia />
            </div>
          </div>
        </div>
      </Reveal>
    </Seccion>
  );
}

/**
 * Cada mitad de la pista debe ser más ancha que la caja, o el carrusel deja un hueco a la derecha.
 * Con pocos elementos se repiten dentro de cada mitad hasta llegar a este mínimo (2026-12-13: la franja quedó en cinco).
 */
const MINIMO_POR_MITAD = 12;

/** La segunda copia y las repeticiones solo existen para que el carrusel no tenga corte: los lectores de pantalla las ignoran. */
function Lista({ items, copia }: { items: readonly DatosLogo[]; copia?: boolean }) {
  const veces = Math.max(1, Math.ceil(MINIMO_POR_MITAD / items.length));
  const repetidos = Array.from({ length: veces }, (_, vuelta) => items.map((item) => ({ item, vuelta }))).flat();
  return (
    <ul
      aria-hidden={copia || undefined}
      className={cn(
        "flex shrink-0 items-center gap-x-12 pr-12 sm:gap-x-14 sm:pr-14",
        "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:px-6",
        copia && "motion-reduce:hidden",
      )}
    >
      {repetidos.map(({ item, vuelta }) => (
        <li
          key={`${item.nombre}-${vuelta}`}
          aria-hidden={vuelta > 0 || undefined}
          className={cn(
            "flex shrink-0 items-center gap-2.5 text-body-sm font-semibold whitespace-nowrap text-text-muted",
            vuelta > 0 && "motion-reduce:hidden",
          )}
        >
          {item.logo ? (
            <span
              className={cn("logo-mascara block bg-text-muted", item.logoEsNombre ? "-my-1.5 size-9" : "size-6")}
              style={{ "--logo": `url(${item.logo})` } as React.CSSProperties}
              aria-hidden
            />
          ) : null}
          {item.logoEsNombre ? <span className="sr-only">{item.nombre}</span> : item.nombre}
        </li>
      ))}
    </ul>
  );
}
