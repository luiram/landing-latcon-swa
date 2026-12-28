import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { Encabezado, type DatosEncabezado } from "@/components/piezas/Encabezado";
import { Carrusel3D } from "@/components/piezas/Carrusel3D";
import { Tarjeta, type DatosTarjeta, type DensidadTarjeta } from "@/components/piezas/Tarjeta";
import { Boton } from "@/components/ui/Boton";
import { Enlace } from "@/components/ui/Enlace";
import type { EnlaceNav } from "@/lib/navegacion";
import { Seccion, type Fondo, type Variante } from "./Seccion";

type GridDeTarjetasProps = {
  tarjetas: readonly DatosTarjeta[];
  encabezado?: DatosEncabezado;
  /** 1: una sola tarjeta a todo el ancho, para no dejar la fila vacía. */
  columnas?: 1 | 2 | 3 | 4;
  /** Por defecto: `compacta` en `compact`, `normal` en `full`. */
  densidad?: DensidadTarjeta;
  cta?: EnlaceNav;
  /** Enlace de texto bajo la grilla, alineado a la izquierda. */
  enlace?: EnlaceNav;
  /**
   * `grilla` (por defecto) o `carrusel`: carrusel 3D que gira solo, con tarjetas `lateral`
   * numeradas por orden (home, ADR 0003 · 2026-12-27). En `carrusel` no aplican `columnas` ni `densidad`.
   */
  disposicion?: "grilla" | "carrusel";
  variante?: Variante;
  fondo?: Fondo;
  id?: string;
};

const COLUMNAS = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/** Grilla de tarjetas. No sabe si contiene sectores, casos, personas o soluciones. Sin tarjetas no se muestra. */
export function GridDeTarjetas({
  tarjetas,
  encabezado,
  columnas = 3,
  densidad,
  cta,
  enlace,
  disposicion = "grilla",
  variante = "compact",
  fondo,
  id,
}: GridDeTarjetasProps) {
  if (tarjetas.length === 0) return null;
  const densidadFinal = densidad ?? (variante === "compact" ? "compacta" : "normal");

  return (
    <Seccion id={id} variante={variante} fondo={fondo} className={disposicion === "carrusel" ? "overflow-x-clip" : undefined}>
      {encabezado ? (
        <Reveal>
          <Encabezado {...encabezado} rol={variante === "compact" ? "heading" : "heading-lg"} />
        </Reveal>
      ) : null}

      {disposicion === "carrusel" ? (
        <Reveal delay={0.08} y={14} className={cn("pb-10", encabezado && "mt-12 sm:mt-14")}>
          <Carrusel3D>
            {tarjetas.map((tarjeta, i) => (
              <Tarjeta
                key={tarjeta.titulo}
                {...tarjeta}
                disposicion="lateral"
                numeral={String(i + 1).padStart(2, "0")}
                nivel={encabezado ? 3 : 2}
              />
            ))}
          </Carrusel3D>
        </Reveal>
      ) : (
        <div className={cn("grid gap-5 sm:gap-6", COLUMNAS[columnas], encabezado && "mt-14 sm:mt-16")}>
          {tarjetas.map((tarjeta, i) => (
            <Reveal key={tarjeta.titulo} delay={0.08 + i * 0.05} y={14}>
              <Tarjeta {...tarjeta} densidad={densidadFinal} nivel={encabezado ? 3 : 2} />
            </Reveal>
          ))}
        </div>
      )}

      {enlace ? (
        <Reveal delay={0.1} className="mt-10">
          <Enlace href={enlace.ruta}>{enlace.etiqueta}</Enlace>
        </Reveal>
      ) : null}

      {cta ? (
        <Reveal delay={0.1} className="mt-14 flex justify-center sm:mt-16">
          <Boton href={cta.ruta}>{cta.etiqueta}</Boton>
        </Reveal>
      ) : null}
    </Seccion>
  );
}
