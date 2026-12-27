import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { Boton } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { Enlace } from "@/components/ui/Enlace";
import { Imagen, type DatosImagen } from "@/components/ui/Imagen";
import { Texto } from "@/components/ui/Texto";
import { Icono, type NombreIcono } from "@/components/ui/Icono";
import { Ilustracion, type DatosIlustracion } from "@/components/ilustraciones/Ilustracion";
import { TextoRico, type TextoEnriquecido } from "@/components/ui/TextoRico";
import { Titulo } from "@/components/ui/Titulo";
import type { EnlaceNav } from "@/lib/navegacion";

type DatosHero = {
  antetitulo?: string;
  titulo: string;
  bajada?: string;
  cta?: EnlaceNav;
  /** Micro-copy bajo el botón. */
  nota?: string;
  enlaceSecundario?: EnlaceNav;
};

export type HeroProps =
  | {
      /**
       * Home (ADR 0008): titular centrado sobre una secuencia de imágenes con corte y desenfoque,
       * dos botones y, abajo, una franja de frases que se encienden al ritmo de las imágenes.
       */
      variante: "compact";
      titulo: TextoEnriquecido;
      bajada?: string;
      cta: EnlaceNav;
      ctaSecundario?: EnlaceNav;
      /** Entre 1 y 4 imágenes; cada una dura 3 s en pantalla. */
      imagenes: readonly DatosImagen[];
      /** Franja inferior, una entrada por imagen. Cada una lleva a su frente (`#seguimiento-y-control`). */
      pilares?: readonly EnlaceNav[];
    }
  | (DatosHero & {
      /** Interiores: fondo claro, imagen opcional a la derecha. */
      variante: "full";
      imagen?: DatosImagen;
      /** Soluciones y sectores (ADR 0008): el hero va en una tarjeta oscura redondeada. */
      tarjeta?: boolean;
      /** Con `tarjeta` y sin imagen: una ilustración animada a la derecha (servicios, 2026-12-27). */
      ilustracion?: DatosIlustracion;
      /** Con `tarjeta`, sin imagen ni ilustración: un ícono grande a la derecha. */
      icono?: NombreIcono;
    });

export function Hero(props: HeroProps) {
  return props.variante === "compact" ? <HeroCompact {...props} /> : <HeroFull {...props} />;
}

/** Duración de cada imagen en la secuencia; el ciclo de 12 s está en globals.css (hero-corte). */
const PASO_S = 3;

function HeroCompact({ titulo, bajada, cta, ctaSecundario, imagenes, pilares }: Extract<HeroProps, { variante: "compact" }>) {
  return (
    // data-header-claro: mientras se vea el hero, el menú va transparente con letra blanca (Header).
    <section data-header-claro className="relative flex min-h-[40rem] flex-col overflow-hidden bg-bg-inverse pt-28 sm:min-h-[44rem] lg:h-[min(100svh,58rem)]">
      <div className="pointer-events-none absolute -inset-[4%]" aria-hidden>
        {imagenes.slice(0, 4).map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn("hero-corte object-cover", i === 0 && "motion-reduce:opacity-100")}
            style={{ animationDelay: `${i * PASO_S}s` }}
          />
        ))}
      </div>
      <div className="velo-centro pointer-events-none absolute inset-0" aria-hidden />

      <Contenedor className="relative z-10 flex flex-1 flex-col items-center justify-center pb-16 text-center sm:pb-20">
        <Reveal className="flex flex-col items-center">
          <Titulo nivel={1} rol="display-xl" tono="on-dark" className="max-w-[16ch] text-shadow-display">
            <TextoRico texto={titulo} tono="on-dark" />
          </Titulo>
          {bajada ? (
            <Texto rol="lead" tono="on-dark-muted" className="mt-6 max-w-[36rem] text-shadow-lead sm:mt-7">
              {bajada}
            </Texto>
          ) : null}
          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:mt-11">
            {ctaSecundario ? (
              <Boton href={ctaSecundario.ruta} variante="inverso">
                {ctaSecundario.etiqueta}
              </Boton>
            ) : null}
            <Boton href={cta.ruta}>{cta.etiqueta}</Boton>
          </div>
        </Reveal>
      </Contenedor>

      {pilares && pilares.length > 0 ? (
        <ul className="relative z-10 grid grid-cols-2 border-t border-on-dark/18 lg:grid-cols-4">
          {pilares.map((pilar, i) => (
            <li key={pilar.ruta} className="border-on-dark/12 odd:border-r lg:border-r lg:last:border-r-0">
              <a
                href={pilar.ruta}
                className="hero-pilar block px-5 pb-5 pt-4 text-body-sm font-semibold text-text-on-dark transition-colors hover:bg-on-dark/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-8"
                style={{ animationDelay: `${i * PASO_S}s` }}
              >
                <span className="hero-barra mb-3 block h-0.5 bg-accent" style={{ animationDelay: `${i * PASO_S}s` }} aria-hidden />
                {pilar.etiqueta}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function HeroFull(props: Extract<HeroProps, { variante: "full" }>) {
  if (props.tarjeta) return <HeroTarjeta {...props} />;
  const { antetitulo, titulo, bajada, cta, nota, enlaceSecundario, imagen } = props;
  return (
    <section className="pb-section-sm sm:pb-section-md">
      <Contenedor>
        <div className={cn("grid items-center gap-10", imagen && "lg:grid-cols-2 lg:gap-14")}>
          <Reveal>
            <div className="max-w-prose-wide">
              {antetitulo ? <Texto rol="eyebrow">{antetitulo}</Texto> : null}
              <Titulo nivel={1} rol="display" className={antetitulo ? "mt-4" : undefined}>
                {titulo}
              </Titulo>
              {bajada ? (
                <Texto rol="lead" className="mt-6 max-w-prose">
                  {bajada}
                </Texto>
              ) : null}
              <Acciones cta={cta} nota={nota} enlaceSecundario={enlaceSecundario} className="mt-10" />
            </div>
          </Reveal>
          {imagen ? (
            <Reveal delay={0.08}>
              <Imagen {...imagen} prioridad sizes="(max-width: 1024px) 100vw, 50vw" />
            </Reveal>
          ) : null}
        </div>
      </Contenedor>
    </section>
  );
}

/** Hero de interiores en tarjeta oscura (F2D, ADR 0008): texto a la izquierda; imagen, ilustración o ícono a la derecha. */
function HeroTarjeta({ antetitulo, titulo, bajada, cta, imagen, ilustracion, icono }: Extract<HeroProps, { variante: "full" }>) {
  return (
    <section className="px-3 pb-section-sm sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[90rem] rounded-panel bg-bg-inverse py-12 sm:py-16 lg:py-20">
        <Contenedor>
          <div className={cn("grid items-center gap-10", (imagen || ilustracion || icono) && "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14")}>
            <Reveal>
              {antetitulo ? <p className="text-body-sm font-semibold text-accent">{antetitulo}</p> : null}
              <Titulo nivel={1} rol="display" tono="on-dark" className={antetitulo ? "mt-4" : undefined}>
                {titulo}
              </Titulo>
              {bajada ? (
                <Texto rol="lead" tono="on-dark-muted" className="mt-6 max-w-prose">
                  {bajada}
                </Texto>
              ) : null}
              {cta ? (
                <Boton href={cta.ruta} className="mt-9">
                  {cta.etiqueta}
                </Boton>
              ) : null}
            </Reveal>
            {imagen ? (
              <Reveal delay={0.08}>
                <Imagen {...imagen} prioridad sizes="(max-width: 1024px) 100vw, 40vw" />
              </Reveal>
            ) : ilustracion ? (
              <Reveal delay={0.08}>
                <Ilustracion {...ilustracion} />
              </Reveal>
            ) : icono ? (
              <div className="hidden justify-center lg:flex" aria-hidden>
                <span className="flex size-40 items-center justify-center rounded-panel border border-on-dark/18 bg-on-dark/8 ring-[1.75rem] ring-on-dark/3">
                  <Icono nombre={icono} tono="oscuro" className="size-20 rounded-card [&>svg]:size-10" />
                </span>
              </div>
            ) : null}
          </div>
        </Contenedor>
      </div>
    </section>
  );
}

type AccionesProps = Pick<DatosHero, "cta" | "nota" | "enlaceSecundario"> & { oscuro?: boolean; className?: string };

function Acciones({ cta, nota, enlaceSecundario, oscuro, className }: AccionesProps) {
  if (!cta && !enlaceSecundario) return null;
  return (
    <div className={className}>
      {cta ? <Boton href={cta.ruta}>{cta.etiqueta}</Boton> : null}
      {nota ? (
        <Texto rol="caption" tono={oscuro ? "on-dark" : "muted"} className={cn("mt-3 max-w-md", oscuro && "text-text-on-dark/72")}>
          {nota}
        </Texto>
      ) : null}
      {enlaceSecundario ? (
        <div className="mt-4">
          <Enlace href={enlaceSecundario.ruta} tono={oscuro ? "on-dark" : "accent"}>
            {enlaceSecundario.etiqueta}
          </Enlace>
        </div>
      ) : null}
    </div>
  );
}
