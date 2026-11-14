import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Encabezado, type DatosEncabezado } from "@/components/piezas/Encabezado";
import { Boton } from "@/components/ui/Boton";
import { Icono, type NombreIcono } from "@/components/ui/Icono";
import { Texto } from "@/components/ui/Texto";
import type { EnlaceNav } from "@/lib/navegacion";
import { Seccion, type Fondo } from "./Seccion";

export type DatosEnlaceLista = { titulo: string; texto?: string; icono?: NombreIcono; ruta: string };

type ListaEnlacesProps = {
  encabezado: DatosEncabezado;
  texto?: string;
  /** Botón bajo el texto de la izquierda. */
  cta?: EnlaceNav;
  items: readonly DatosEnlaceLista[];
  fondo?: Fondo;
  id?: string;
};

/**
 * A la izquierda, encabezado, párrafo y botón; a la derecha, una lista de enlaces con ícono oscuro
 * (F2D, "Otros frentes", ADR 0008). Sin elementos no se muestra. No tiene variantes (ADR 0003).
 */
export function ListaEnlaces({ encabezado, texto, cta, items, fondo, id }: ListaEnlacesProps) {
  if (items.length === 0) return null;
  return (
    <Seccion id={id} variante="full" fondo={fondo}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <Encabezado {...encabezado} rol="heading-lg" />
          {texto ? <Texto className="mt-5 max-w-prose">{texto}</Texto> : null}
          {cta ? (
            <Boton href={cta.ruta} variante="secundario" className="mt-8">
              {cta.etiqueta}
            </Boton>
          ) : null}
        </Reveal>
        <ul className="space-y-3.5">
          {items.map((item, i) => (
            <Reveal key={item.ruta} as="li" delay={0.05 + i * 0.05} y={12}>
              <Link
                href={item.ruta}
                className="group flex items-center gap-4 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {item.icono ? <Icono nombre={item.icono} tono="oscuro" className="size-13" /> : null}
                <span className="flex-1 rounded-card bg-bg-panel px-5 py-4 shadow-card transition-shadow group-hover:shadow-card-accent-hover">
                  <span className="block text-body font-semibold text-text-primary group-hover:text-accent-text">{item.titulo} →</span>
                  {item.texto ? <span className="mt-0.5 block text-body-sm text-text-muted">{item.texto}</span> : null}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </Seccion>
  );
}
