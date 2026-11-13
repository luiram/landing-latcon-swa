"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";
import { Texto } from "@/components/ui/Texto";
import type { DatosPaso } from "./Paso";

type PasoGiratorioProps = DatosPaso & {
  numero: number;
  /** Rótulo del reverso, p. ej. "Resultado". */
  etiquetaResultado?: string;
  /** Texto de la acción en el frente y en el reverso. */
  textos?: { verResultado: string; volver: string };
  className?: string;
};

const TEXTOS = { verResultado: "Ver el resultado", volver: "Volver" };

/**
 * Paso que gira al hacer clic (ADR 0008): al frente, numeral, título y texto; al reverso, el resultado.
 * Es un botón (teclado y lector de pantalla); la cara oculta queda fuera del árbol de accesibilidad.
 * Con "reducir movimiento" cambia de cara sin girar.
 */
export function PasoGiratorio({ numero, titulo, texto, resultado, etiquetaResultado, textos = TEXTOS, className }: PasoGiratorioProps) {
  const [girado, setGirado] = useState(false);
  const numeral = String(numero).padStart(2, "0");
  const cara = "col-start-1 row-start-1 flex flex-col rounded-card p-6 backface-hidden";

  return (
    <button
      type="button"
      aria-pressed={girado}
      onClick={() => setGirado((v) => !v)}
      className={cn(
        "group h-full w-full text-left perspective-distant",
        "rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-accent-soft",
        className,
      )}
    >
      <span
        className={cn(
          "grid h-full transform-3d transition-transform duration-700 ease-out-soft motion-reduce:transition-none",
          girado && "rotate-y-180",
        )}
      >
        {/* Frente */}
        <span
          className={cn(cara, "border border-accent/30 bg-bg-panel shadow-card-accent transition-shadow group-hover:shadow-card-accent-hover")}
          aria-hidden={girado}
        >
          <span className="text-heading-sm leading-heading font-semibold tabular-nums text-accent-text">{numeral}</span>
          <span className="mt-3 block text-title-sm leading-title font-semibold tracking-title text-text-primary">{titulo}</span>
          {texto ? (
            <Texto rol="small" como="span" className="mt-3 block flex-1">
              {texto}
            </Texto>
          ) : (
            <span className="flex-1" />
          )}
          {resultado ? (
            <span className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-semibold text-accent-text">
              <RotateCw aria-hidden className="size-4" />
              {textos.verResultado}
            </span>
          ) : null}
        </span>

        {/* Reverso */}
        {resultado ? (
          <span
            className={cn(cara, "rotate-y-180 bg-bg-inverse text-text-on-dark shadow-card-accent")}
            aria-hidden={!girado}
          >
            <span className="text-heading-sm leading-heading font-semibold tabular-nums text-accent">{numeral}</span>
            {etiquetaResultado ? (
              <span className="mt-3 block text-label font-semibold uppercase tracking-label text-accent">
                {etiquetaResultado}
              </span>
            ) : null}
            <span className="mt-2 block flex-1 text-body leading-title font-semibold">{resultado}</span>
            <span className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-semibold text-text-on-dark-muted">
              <RotateCw aria-hidden className="size-4 -scale-x-100" />
              {textos.volver}
            </span>
          </span>
        ) : null}
      </span>
    </button>
  );
}
