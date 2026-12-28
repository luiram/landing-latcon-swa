import {
  Activity,
  BadgeCheck,
  BellRing,
  Bot,
  Briefcase,
  ChartColumn,
  ClipboardCheck,
  Database,
  Egg,
  Eye,
  Factory,
  Flag,
  Flower2,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  LayoutGrid,
  Leaf,
  MapPinned,
  MessageCircle,
  MessagesSquare,
  Plug,
  Radio,
  Rows3,
  ScanSearch,
  Smartphone,
  Sprout,
  Target,
  TrendingUp,
  Users,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

/** Íconos que el contenido puede pedir por nombre. Para sumar uno, se agrega aquí (ADR 0008). */
const ICONOS = {
  // Frentes
  tablero: LayoutDashboard,
  verificacion: ClipboardCheck,
  tendencia: TrendingUp,
  objetivo: Target,
  // Capacidades
  integracion: Plug,
  datos: Database,
  sensor: Radio,
  celular: Smartphone,
  mapa: MapPinned,
  flujo: Workflow,
  whatsapp: MessageCircle,
  evidencia: BadgeCheck,
  vision: Eye,
  conversacion: MessagesSquare,
  agente: Bot,
  alerta: BellRing,
  grafica: ChartColumn,
  meta: Flag,
  equipo: Users,
  unidad: LayoutGrid,
  actividad: Activity,
  analisis: ScanSearch,
  // Sectores y áreas de la operación
  energia: Factory,
  agro: Leaf,
  avicultura: Egg,
  salud: HeartPulse,
  flores: Flower2,
  operacion: Gauge,
  galpon: Warehouse,
  cultivo: Sprout,
  camas: Rows3,
  gerencia: Briefcase,
} satisfies Record<string, LucideIcon>;

export type NombreIcono = keyof typeof ICONOS;

type IconoProps = {
  nombre: NombreIcono;
  /** `suave`: tinte naranja con trazo naranja oscuro. `oscuro`: cuadro oscuro con trazo naranja. */
  tono?: "suave" | "oscuro";
  className?: string;
};

/** Ícono de línea dentro de un cuadro. Decorativo: el título de al lado ya dice qué es. */
export function Icono({ nombre, tono = "suave", className }: IconoProps) {
  const Componente = ICONOS[nombre];
  return (
    <span
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-card-sm",
        tono === "suave" ? "bg-bg-accent-soft text-accent-text" : "bg-bg-inverse text-accent",
        className,
      )}
      aria-hidden
    >
      <Componente className="size-5" strokeWidth={1.75} />
    </span>
  );
}
