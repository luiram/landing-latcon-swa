import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Contenedor } from "@/components/ui/Contenedor";
import type { DatosImagen } from "@/components/ui/Imagen";
import { TextoRico, type TextoEnriquecido } from "@/components/ui/TextoRico";
import { Titulo } from "@/components/ui/Titulo";

type BandaImagenProps = {
  /** Una frase corta. Va como título de sección (h2). */
  frase: TextoEnriquecido;
  /** Imagen de fondo; se muestra desenfocada y oscurecida, solo como textura. */
  imagen: DatosImagen;
  id?: string;
};

/**
 * Pausa visual entre secciones (ADR 0008): una frase sobre una imagen desenfocada a todo el ancho.
 * Es la misma en el home y en interiores: no tiene variantes (ADR 0003).
 */
export function BandaImagen({ frase, imagen, id }: BandaImagenProps) {
  return (
    <section id={id} className="relative isolate flex min-h-64 scroll-mt-36 items-center overflow-hidden bg-bg-inverse py-16 sm:min-h-72">
      <Image src={imagen.src} alt="" fill sizes="100vw" className="-z-10 scale-110 object-cover blur-[6px]" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-bg-inverse/60" aria-hidden />
      <Contenedor>
        <Reveal>
          <Titulo rol="heading-lg" tono="on-dark" className="mx-auto max-w-3xl text-center">
            <TextoRico texto={frase} tono="on-dark" />
          </Titulo>
        </Reveal>
      </Contenedor>
    </section>
  );
}
