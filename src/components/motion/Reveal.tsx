"use client";

import { createContext, useContext, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds */
  delay?: number;
  /** Initial vertical offset in px */
  y?: number;
  /** Use `li` when this reveal is a direct child of `ol` */
  as?: "div" | "li";
};

/** Visibilidad del grupo que contiene al Reveal; `null` fuera de un grupo. */
const GrupoEnVista = createContext<boolean | null>(null);

const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -10% 0px" } as const;

/**
 * Hace aparecer juntos los Reveal que contiene, cuando el grupo entra en pantalla, en vez de uno por uno.
 * Para secciones de dos columnas: sin grupo, la columna corta aparece antes que la larga (revisión del 2026-12-13).
 * Cada Reveal conserva su `delay`, así que el escalonamiento se mantiene.
 */
export function RevealGrupo({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enVista = useInView(ref, { once: true, amount: 0, margin: "0px 0px -12% 0px" });
  return (
    <div ref={ref} className={className}>
      <GrupoEnVista.Provider value={enVista}>{children}</GrupoEnVista.Provider>
    </div>
  );
}

export function Reveal({ children, className, delay = 0, y = 18, as = "div" }: RevealProps) {
  const grupo = useContext(GrupoEnVista);
  const oculto = { opacity: 0, y };
  const visible = { opacity: 1, y: 0 };
  const common = {
    initial: oculto,
    ...(grupo === null ? { whileInView: visible, viewport: VIEWPORT } : { animate: grupo ? visible : oculto }),
    transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] as const },
    className: cn(className),
  };

  if (as === "li") {
    return <motion.li {...common}>{children}</motion.li>;
  }

  return <motion.div {...common}>{children}</motion.div>;
}
