import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Encabezado, type DatosEncabezado } from "@/components/piezas/Encabezado";
import { Enlace } from "@/components/ui/Enlace";
import type { DatosImagen } from "@/components/ui/Imagen";
import { Icono, type NombreIcono } from "@/components/ui/Icono";
import type { EnlaceNav } from "@/lib/navegacion";
import { Seccion, type Fondo } from "./Seccion";

export type DatosFila = {
  titulo: string;
  /** Línea bajo el título, sobre la foto. */
  subtitulo?: string;
  imagen: DatosImagen;
  detalle: readonly { titulo: string; texto?: string; icono?: NombreIcono }[];
  enlace?: EnlaceNav;
};

type TarjetasConDetalleProps = {
  filas: readonly DatosFila[];
  encabezado?: DatosEncabezado;
  /** Antepone 01, 02… al título de cada fila. */
  numerado?: boolean;
  fondo?: Fondo;
  id?: string;
};

/**
 * Cada fila: una tarjeta con foto y título a la izquierda y su detalle con ícono a la derecha
 * (F6A, modelo Xmartlabs, ADR 0008). Sin filas no se muestra. No tiene variantes (ADR 0003).
 */
export function TarjetasConDetalle({ filas, encabezado, numerado, fondo, id }: TarjetasConDetalleProps) {
  if (filas.length === 0) return null;
  return (
    <Seccion id={id} variante="full" fondo={fondo}>
      {encabezado ? (
        <Reveal>
          <Encabezado {...encabezado} rol="heading-lg" />
        </Reveal>
      ) : null}
      <div className={encabezado ? "mt-12 space-y-6" : "space-y-6"}>
        {filas.map((fila, i) => (
          <Reveal
            key={fila.titulo}
            y={16}
            className="grid gap-6 rounded-panel bg-bg-panel p-4 shadow-card sm:p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8"
          >
            <div className="relative flex min-h-64 flex-col justify-end overflow-hidden rounded-card p-6 text-text-on-dark">
              <Image src={fila.imagen.src} alt={fila.imagen.alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-bg-inverse/92 via-bg-inverse/40 to-transparent" aria-hidden />
              <div className="relative">
                {numerado ? <p className="text-body-sm font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p> : null}
                <h3 className="mt-1 text-title leading-heading font-semibold tracking-heading">{fila.titulo}</h3>
                {fila.subtitulo ? <p className="mt-2 text-body-sm leading-body text-text-on-dark-muted">{fila.subtitulo}</p> : null}
              </div>
            </div>
            <div className="flex flex-col justify-center py-2 md:pr-4">
              <ul className="divide-y divide-border-subtle">
                {fila.detalle.map((d) => (
                  <li key={d.titulo} className="flex items-center gap-4 py-4">
                    {d.icono ? <Icono nombre={d.icono} /> : null}
                    <span>
                      <span className="block text-body font-semibold text-text-primary">{d.titulo}</span>
                      {d.texto ? <span className="mt-0.5 block text-body-sm leading-body text-text-muted">{d.texto}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              {fila.enlace ? (
                <Enlace href={fila.enlace.ruta} className="mt-4 self-start">
                  {fila.enlace.etiqueta}
                </Enlace>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </Seccion>
  );
}
