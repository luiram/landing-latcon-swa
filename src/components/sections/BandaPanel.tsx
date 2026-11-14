import { Reveal } from "@/components/motion/Reveal";
import { Boton } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { Texto } from "@/components/ui/Texto";
import { TextoRico, type TextoEnriquecido } from "@/components/ui/TextoRico";
import { Titulo } from "@/components/ui/Titulo";
import type { EnlaceNav } from "@/lib/navegacion";

type BandaPanelProps = {
  antetitulo?: string;
  titulo: string;
  texto?: string;
  cta?: EnlaceNav;
  /** Frase grande en una tarjeta a la derecha. */
  destacado?: TextoEnriquecido;
  id?: string;
};

/**
 * Panel oscuro redondeado a casi todo el ancho, con texto y botón a la izquierda y una frase destacada a la
 * derecha (F2D, modelo Tryolabs, ADR 0008). No sabe si lleva al método o a otra página. No tiene variantes.
 */
export function BandaPanel({ antetitulo, titulo, texto, cta, destacado, id }: BandaPanelProps) {
  return (
    <section id={id} className="scroll-mt-36 px-3 py-section-sm sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[90rem] rounded-panel bg-bg-inverse py-12 sm:py-16">
        <Contenedor>
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              {antetitulo ? <p className="text-body-sm font-semibold text-accent">{antetitulo}</p> : null}
              <Titulo rol="heading" tono="on-dark" className={antetitulo ? "mt-3" : undefined}>
                {titulo}
              </Titulo>
              {texto ? (
                <Texto tono="on-dark-muted" className="mt-4 max-w-prose">
                  {texto}
                </Texto>
              ) : null}
              {cta ? (
                <Boton href={cta.ruta} variante="inverso" className="mt-8">
                  {cta.etiqueta}
                </Boton>
              ) : null}
            </div>
            {destacado ? (
              <p className="rounded-card border border-on-dark/14 bg-on-dark/6 p-7 text-heading-sm leading-heading font-semibold tracking-heading text-text-on-dark sm:p-9 sm:text-heading">
                <TextoRico texto={destacado} tono="on-dark" />
              </p>
            ) : null}
          </Reveal>
        </Contenedor>
      </div>
    </section>
  );
}
