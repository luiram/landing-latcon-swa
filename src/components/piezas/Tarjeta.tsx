import { cn } from "@/lib/cn";
import { Cita } from "@/components/ui/Cita";
import { Enlace } from "@/components/ui/Enlace";
import { ItemLista } from "@/components/piezas/ItemLista";
import { IconoAnimado, tieneGesto } from "@/components/ilustraciones/IconoAnimado";
import { Icono, type NombreIcono } from "@/components/ui/Icono";
import { Imagen, type DatosImagen } from "@/components/ui/Imagen";
import { Texto } from "@/components/ui/Texto";
import { Titulo } from "@/components/ui/Titulo";
import type { EnlaceNav } from "@/lib/navegacion";

/** Todo es opcional salvo el título. Un caso, un sector, una persona o una solución son datos, no tarjetas distintas. */
export type DatosTarjeta = {
  titulo: string;
  /** Ancla para enlazar la tarjeta (`#seguimiento-y-control`). */
  id?: string;
  /** Ícono de línea sobre el título. */
  icono?: NombreIcono;
  antetitulo?: string;
  texto?: string;
  /** Viñetas bajo el texto. */
  lista?: readonly string[];
  cita?: string;
  /** Línea final separada: sectores, tecnologías, etapa. */
  pie?: string;
  imagen?: DatosImagen;
  enlace?: EnlaceNav;
};

export type DensidadTarjeta = "compacta" | "normal" | "destacada";

type TarjetaProps = DatosTarjeta & {
  densidad?: DensidadTarjeta;
  /**
   * `apilada`: ícono, título y texto uno debajo del otro. `lateral` (carrusel del home, 2026-12-27):
   * rótulo con numeral, título, lista con check y enlace a la izquierda; ícono grande a la derecha.
   */
  disposicion?: "apilada" | "lateral";
  /** "01", "02"…: lo pone la sección según el orden, no los datos. Solo en `lateral`. */
  numeral?: string;
  nivel?: 2 | 3 | 4;
  className?: string;
};

const DENSIDADES: Record<DensidadTarjeta, string> = {
  compacta: "rounded-card-sm p-4",
  normal: "rounded-card p-5 sm:p-6",
  destacada: "rounded-card border-accent/30 p-5 shadow-card-accent sm:p-6",
};

export function Tarjeta({
  titulo,
  id,
  icono,
  antetitulo,
  texto,
  lista,
  cita,
  pie,
  imagen,
  enlace,
  densidad = "normal",
  disposicion = "apilada",
  numeral,
  nivel = 3,
  className,
}: TarjetaProps) {
  if (disposicion === "lateral") {
    return (
      <TarjetaLateral
        {...{ titulo, id, icono, antetitulo, lista, enlace, numeral, nivel, className }}
      />
    );
  }
  const compacta = densidad === "compacta";
  return (
    <article
      id={id}
      className={cn(
        "flex h-full scroll-mt-36 flex-col border border-border-subtle bg-bg-panel shadow-card transition-all duration-300",
        DENSIDADES[densidad],
        enlace && "hover:border-accent/30 hover:shadow-card-accent-hover",
        className,
      )}
    >
      {imagen ? <Imagen {...imagen} sizes="(max-width: 640px) 100vw, 33vw" className="mb-5 rounded-card-sm" /> : null}
      {icono ? <Icono nombre={icono} className="mb-4" /> : null}
      {antetitulo ? (
        <Texto rol="label" className="mb-2">
          {antetitulo}
        </Texto>
      ) : null}
      <Titulo nivel={nivel} rol={compacta ? "item" : "title-sm"}>
        {titulo}
      </Titulo>
      {texto ? (
        <Texto rol={compacta ? "small" : "body-sm"} className={cn("flex-1", compacta ? "mt-2" : "mt-3")}>
          {texto}
        </Texto>
      ) : null}
      {lista && lista.length > 0 ? (
        <ul className={cn("flex-1 space-y-2 text-body-sm leading-body text-text-muted", compacta ? "mt-3" : "mt-4")}>
          {lista.map((item) => (
            <ItemLista key={item}>{item}</ItemLista>
          ))}
        </ul>
      ) : null}
      {cita ? <Cita className="mt-4">{cita}</Cita> : null}
      {pie ? (
        <p className="mt-4 border-t border-border-subtle pt-4 text-caption leading-4 font-medium uppercase tracking-wide text-accent-text">
          {pie}
        </p>
      ) : null}
      {enlace ? (
        <Enlace href={enlace.ruta} className={cn("mt-auto self-start", compacta ? "pt-3" : "pt-5")}>
          {enlace.etiqueta}
        </Enlace>
      ) : null}
    </article>
  );
}

type TarjetaLateralProps = Pick<TarjetaProps, "titulo" | "id" | "icono" | "antetitulo" | "lista" | "enlace" | "numeral" | "className"> & {
  nivel: 2 | 3 | 4;
};

/**
 * Tarjeta del carrusel 3D: se lee como un argumento (qué servicio es, qué promete, qué incluye y adónde
 * seguir), con el ícono grande a la derecha. Alto mínimo fijo para que todas giren con la misma silueta.
 */
function TarjetaLateral({ titulo, id, icono, antetitulo, lista, enlace, numeral, nivel, className }: TarjetaLateralProps) {
  const claseIcono =
    "col-start-2 row-span-2 row-start-1 size-18 self-start rounded-card lg:row-span-4 lg:size-40 lg:self-center lg:rounded-panel";
  return (
    <article
      id={id}
      className={cn(
        "grid min-h-90 scroll-mt-36 grid-cols-[1fr_auto] content-center gap-x-4 rounded-card border border-border-subtle bg-bg-panel px-6 py-7 shadow-card sm:gap-x-6 sm:px-8 lg:gap-x-10 lg:px-11 lg:py-9",
        className,
      )}
    >
      {antetitulo ? (
        <p className="col-start-1 text-label leading-5 font-semibold uppercase tracking-label text-accent-text sm:text-caption">
          {numeral ? (
            <span className="tabular-nums">
              {numeral}
              <span className="mx-2 inline-block h-px w-3 bg-current align-middle opacity-50 sm:mx-2.5 sm:w-4.5" aria-hidden />
            </span>
          ) : null}
          {antetitulo}
        </p>
      ) : null}
      <Titulo nivel={nivel} rol="title" className="col-start-1 mt-2 text-text-strong">
        {titulo}
      </Titulo>
      {icono ? (
        tieneGesto(icono) ? (
          <IconoAnimado nombre={icono} className={claseIcono} />
        ) : (
          <Icono nombre={icono} className={claseIcono} />
        )
      ) : null}
      {lista && lista.length > 0 ? (
        <ul className="col-span-2 mt-5 space-y-2.5 border-t border-border-subtle pt-4 text-body-sm leading-title text-text-muted lg:col-span-1">
          {lista.map((item) => (
            <ItemLista key={item} marca="check">
              {item}
            </ItemLista>
          ))}
        </ul>
      ) : null}
      {enlace ? (
        <Enlace href={enlace.ruta} className="col-span-2 mt-5 justify-self-start text-body lg:col-span-1">
          {enlace.etiqueta}
        </Enlace>
      ) : null}
    </article>
  );
}
