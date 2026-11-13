import { ClipboardCheck, LayoutDashboard, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/** Íconos que el contenido puede pedir por nombre. Para sumar uno, se agrega aquí (ADR 0008). */
const ICONOS = {
  tablero: LayoutDashboard,
  verificacion: ClipboardCheck,
  tendencia: TrendingUp,
  objetivo: Target,
} satisfies Record<string, LucideIcon>;

export type NombreIcono = keyof typeof ICONOS;

type IconoProps = {
  nombre: NombreIcono;
  className?: string;
};

/** Ícono de línea dentro de un cuadro con tinte naranja. Decorativo: el título de al lado ya dice qué es. */
export function Icono({ nombre, className }: IconoProps) {
  const Componente = ICONOS[nombre];
  return (
    <span
      className={cn("inline-flex size-11 items-center justify-center rounded-card-sm bg-bg-accent-soft text-accent-text", className)}
      aria-hidden
    >
      <Componente className="size-5" strokeWidth={1.75} />
    </span>
  );
}
