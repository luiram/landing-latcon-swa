import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { Boton } from "@/components/ui/Boton";
import type { DatosImagen } from "@/components/ui/Imagen";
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
  /** Pasos cortos sobre el botón: qué pasa después de hacer clic (ADR 0008). */
  pasos?: readonly string[];
  /**
   * Con imagen, el cierre es una tarjeta en degradado naranja con la foto a un lado (home, ADR 0008).
   * Sin imagen, una banda centrada.
   */
  imagen?: DatosImagen;
  /** `compact`: fondo claro. `full`: banda oscura que cierra una página interior. */
  variante?: Variante;
  id?: string;
};

/** Titular, botón y micro-copy. Cierra casi todas las páginas. */
export function BandaCTA({ titulo, texto, cta, nota, pasos, imagen, variante = "compact", id }: BandaCTAProps) {
  if (imagen) return <TarjetaCTA titulo={titulo} texto={texto} cta={cta} pasos={pasos} imagen={imagen} id={id} />;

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

function TarjetaCTA({
  titulo,
  texto,
  cta,
  pasos,
  imagen,
  id,
}: Required<Pick<BandaCTAProps, "titulo" | "cta" | "imagen">> & Pick<BandaCTAProps, "texto" | "pasos" | "id">) {
  return (
    <Seccion id={id} variante="compact" className="py-14 sm:py-16 lg:py-20">
      <Reveal>
        <div className="grid overflow-hidden rounded-card bg-linear-to-br from-cta-from to-cta-to md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative min-h-52 md:min-h-full">
            <Image src={imagen.src} alt={imagen.alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <Titulo rol="heading" tono="on-dark">
              {titulo}
            </Titulo>
            {texto ? (
              <Texto tono="on-dark" className="mt-4 max-w-prose">
                {texto}
              </Texto>
            ) : null}
            {pasos ? <Pasos pasos={pasos} oscuro alineacion="inicio" /> : null}
            <Boton href={cta.ruta} variante="claro" className="mt-8">
              {cta.etiqueta}
            </Boton>
          </div>
        </div>
      </Reveal>
    </Seccion>
  );
}

function Pasos({ pasos, oscuro, alineacion = "centro" }: { pasos: readonly string[]; oscuro?: boolean; alineacion?: "centro" | "inicio" }) {
  return (
    <ol className={cn("mt-6 flex flex-wrap gap-2", alineacion === "centro" && "justify-center")}>
      {pasos.map((paso, i) => (
        <li
          key={paso}
          className={cn(
            "rounded-pill border px-3.5 py-1.5 text-body-sm font-medium",
            oscuro ? "border-on-dark/35 text-text-on-dark" : "border-border-subtle text-text-primary",
          )}
        >
          {i + 1} · {paso}
        </li>
      ))}
    </ol>
  );
}
