import { cn } from "@/lib/cn";

/**
 * Íconos de los cuatro servicios con un gesto propio (ADR 0003 · 2026-12-27). Mismos trazos que los de
 * lucide-react que usa `Icono` (LayoutDashboard, ClipboardCheck, TrendingUp, Target), dibujados aquí
 * porque el gesto necesita clases y `pathLength` en cada trazo. Los gestos viven en globals.css y solo
 * corren cuando la tarjeta está al centro de un `Carrusel3D`; fuera de él el ícono queda quieto.
 */
const TRAZOS = {
  tablero: (
    <>
      <rect className="dato" width="7" height="9" x="14" y="12" rx="1" />
      <rect className="cuadro" width="7" height="9" x="3" y="3" rx="1" />
      <rect className="cuadro" width="7" height="5" x="14" y="3" rx="1" style={{ animationDelay: "0.12s" }} />
      <rect className="cuadro" width="7" height="9" x="14" y="12" rx="1" style={{ animationDelay: "0.24s" }} />
      <rect className="cuadro" width="7" height="5" x="3" y="16" rx="1" style={{ animationDelay: "0.36s" }} />
    </>
  ),
  verificacion: (
    <>
      <g className="cuerpo">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      </g>
      <path className="check" pathLength={1} d="m9 14 2 2 4-4" />
    </>
  ),
  tendencia: (
    <>
      <polyline className="linea" pathLength={1} points="2 17 8.5 10.5 13.5 15.5 22 7" />
      <polyline className="flecha" points="16 7 22 7 22 13" />
    </>
  ),
  objetivo: (
    <>
      <circle className="anillo" cx="12" cy="12" r="10" />
      <circle className="anillo" cx="12" cy="12" r="6" style={{ animationDelay: "0.14s" }} />
      <circle className="centro" cx="12" cy="12" r="2" />
    </>
  ),
};

export type NombreGesto = keyof typeof TRAZOS;

export function tieneGesto(nombre: string): nombre is NombreGesto {
  return nombre in TRAZOS;
}

type IconoAnimadoProps = {
  nombre: NombreGesto;
  /** Tamaño y radio del cuadro; el dibujo ocupa la mitad del lado. */
  className?: string;
};

/** Ícono de línea en un cuadro de tinte naranja. Decorativo: el título de al lado ya dice qué es. */
export function IconoAnimado({ nombre, className }: IconoAnimadoProps) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center bg-bg-accent-soft text-accent-text", className)}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        className={cn("icono-gesto size-1/2 overflow-visible", `gesto-${nombre}`)}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {TRAZOS[nombre]}
      </svg>
    </span>
  );
}
