import { Reveal, RevealGrupo } from "@/components/motion/Reveal";
import { Encabezado, type DatosEncabezado } from "@/components/piezas/Encabezado";
import { Texto } from "@/components/ui/Texto";
import { Seccion, type Fondo } from "./Seccion";

export type DatosPregunta = { pregunta: string; respuesta: string };

type PreguntasRespuestasProps = {
  encabezado: DatosEncabezado;
  /** Párrafo bajo el encabezado, a la izquierda. */
  texto?: string;
  preguntas: readonly DatosPregunta[];
  fondo?: Fondo;
  id?: string;
};

/**
 * A la izquierda, el encabezado y un párrafo; a la derecha, preguntas con su respuesta siempre visible
 * (F2D, modelo Tryolabs, ADR 0008). Sin preguntas no se muestra. No tiene variantes (ADR 0003).
 */
export function PreguntasRespuestas({ encabezado, texto, preguntas, fondo, id }: PreguntasRespuestasProps) {
  if (preguntas.length === 0) return null;
  return (
    <Seccion id={id} variante="full" fondo={fondo}>
      {/* Las dos columnas aparecen juntas al entrar en pantalla, no un lado y luego el otro. */}
      <RevealGrupo className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* En escritorio el encabezado acompaña el scroll mientras se leen las preguntas (revisión del 2026-12-13). */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Encabezado {...encabezado} rol="heading-lg" />
          {texto ? <Texto className="mt-5 max-w-prose">{texto}</Texto> : null}
        </Reveal>
        <dl className="space-y-3.5">
          {preguntas.map((p, i) => (
            <Reveal key={p.pregunta} delay={0.05 + i * 0.05} y={12} className="rounded-card bg-bg-panel px-5 py-5 shadow-card sm:px-6">
              <dt className="text-title-sm leading-title font-semibold tracking-title text-text-primary">{p.pregunta}</dt>
              <dd className="mt-2 text-body-sm leading-body text-text-muted">{p.respuesta}</dd>
            </Reveal>
          ))}
        </dl>
      </RevealGrupo>
    </Seccion>
  );
}
