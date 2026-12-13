import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { Boton } from "@/components/ui/Boton";
import { Icono } from "@/components/ui/Icono";
import { Texto } from "@/components/ui/Texto";
import { Titulo } from "@/components/ui/Titulo";
import type { EnlaceNav } from "@/lib/navegacion";
import { Seccion, type Variante } from "./Seccion";

type BandaCTAProps = {
  titulo: string;
  texto?: string;
  cta: EnlaceNav;
  /** Micro-copy bajo el botón. */
  nota?: string;
  /**
   * Qué pasa después de hacer clic (ADR 0008). Con pasos y variante `compact`, el cierre es una tarjeta oscura en dos
   * columnas (home); en la banda `full` van como etiquetas bajo el texto.
   */
  pasos?: readonly string[];
  /** `compact`: fondo claro. `full`: banda oscura que cierra una página interior. */
  variante?: Variante;
  id?: string;
};

/** Titular, botón y micro-copy. Cierra casi todas las páginas. */
export function BandaCTA({ titulo, texto, cta, nota, pasos, variante = "compact", id }: BandaCTAProps) {
  if (pasos && variante === "compact") return <TarjetaCTA titulo={titulo} texto={texto} cta={cta} pasos={pasos} id={id} />;

  const oscura = variante === "full";
  return (
    <Seccion id={id} variante="compact" fondo={oscura ? "inverse" : "page"}>
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <Titulo rol={oscura ? "heading" : "heading-sm"} tono={oscura ? "on-dark" : "normal"}>
            {titulo}
          </Titulo>
          {texto ? (
            <Texto tono={oscura ? "on-dark-muted" : "muted"} className="mt-4">
              {texto}
            </Texto>
          ) : null}
          {pasos ? <Pasos pasos={pasos} oscuro={oscura} /> : null}
          <div className="mt-8 flex flex-col items-center">
            <Boton href={cta.ruta}>{cta.etiqueta}</Boton>
            {nota ? (
              <Texto rol="caption" tono={oscura ? "on-dark-muted" : "muted"} className="mt-3 max-w-md">
                {nota}
              </Texto>
            ) : null}
          </div>
        </div>
      </Reveal>
    </Seccion>
  );
}

/**
 * Cierre del home (ADR 0008; sin foto ni numerales desde el 2026-12-13): tarjeta oscura con el titular, el texto y el botón
 * a la izquierda, y a la derecha lo que pasa después de hacer clic, en lista con ícono.
 */
function TarjetaCTA({
  titulo,
  texto,
  cta,
  pasos,
  id,
}: Required<Pick<BandaCTAProps, "titulo" | "cta" | "pasos">> & Pick<BandaCTAProps, "texto" | "id">) {
  return (
    <Seccion id={id} variante="compact" className="py-14 sm:py-16 lg:py-20">
      <Reveal>
        <div className="grid gap-10 rounded-card bg-bg-inverse px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:px-14 lg:py-14">
          <div>
            <Titulo rol="heading" tono="on-dark">
              {titulo}
            </Titulo>
            {texto ? (
              <Texto tono="on-dark-muted" className="mt-4 max-w-prose">
                {texto}
              </Texto>
            ) : null}
            <Boton href={cta.ruta} className="mt-8">
              {cta.etiqueta}
            </Boton>
          </div>
          <ul className="divide-y divide-on-dark/15 border-y border-on-dark/15">
            {pasos.map((paso) => (
              <li key={paso} className="flex items-center gap-4 py-4 text-body font-medium text-text-on-dark">
                <Icono nombre="verificacion" tono="oscuro" className="size-10 bg-on-dark/8" />
                {paso}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Seccion>
  );
}

function Pasos({ pasos, oscuro, alineacion = "centro" }: { pasos: readonly string[]; oscuro?: boolean; alineacion?: "centro" | "inicio" }) {
  return (
    <ol className={cn("mt-6 flex flex-wrap gap-2", alineacion === "centro" && "justify-center")}>
      {pasos.map((paso) => (
        <li
          key={paso}
          className={cn(
            "rounded-pill border px-3.5 py-1.5 text-body-sm font-medium",
            oscuro ? "border-on-dark/35 text-text-on-dark" : "border-border-subtle text-text-primary",
          )}
        >
          {paso}
        </li>
      ))}
    </ol>
  );
}
