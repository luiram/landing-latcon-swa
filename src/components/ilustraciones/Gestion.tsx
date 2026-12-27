import { cn } from "@/lib/cn";
import { Escena, LineaDeTiempo, senal } from "./escena";

/**
 * Gestión y mejora: el objetivo se despliega en tres indicadores; dos van sobre la meta y uno se desvía.
 * Se resalta el camino del objetivo a ese indicador y aparece quién debe actuar, que manda la señal.
 */

const CARTAS = [70, 190, 310];
const CHISPAS = [
  "M82 246 L98 240 L114 242 L130 232 L146 228 L158 222",
  "M202 244 L218 238 L234 240 L250 236 L266 230 L278 228",
  "M322 238 L338 234 L354 240 L370 252 L386 262 L398 270",
];

export function Gestion({ alt }: { alt: string }) {
  const tl = new LineaDeTiempo("gestion", {
    ".rama": "fill:none;stroke:currentColor;stroke-opacity:.3;stroke-width:1.5;stroke-linejoin:round",
    ".nodo": "fill:var(--color-bg-inverse);stroke:currentColor;stroke-opacity:.5;stroke-width:1.6",
    ".meta": "stroke:currentColor;stroke-opacity:.22;stroke-width:1;stroke-dasharray:3 4",
    ".chispa": "fill:none;stroke:currentColor;stroke-opacity:.8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round",
    ".borde": "fill:none;stroke:var(--color-accent);stroke-width:1.5",
  });

  const contenido = (
    <>
      {/* Ramas del objetivo a los indicadores */}
      {["M240 77 V105 H120 V132", "M240 77 V132", "M240 77 V105 H360 V132"].map((d, i) => (
        <path key={`r${i}`} className={cn("rama dibujo", tl.dibuja(0.8, 1.8))} d={d} pathLength={1} />
      ))}
      {CARTAS.map((x0, i) => (
        <path key={`v${i}`} className={cn("rama dibujo", tl.dibuja(2.1 + i * 0.15, 2.6 + i * 0.15))} d={`M${x0 + 50} 148 V200`} pathLength={1} />
      ))}
      {/* Camino resaltado del objetivo al indicador que se desvía */}
      <path className={cn("acento-trazo dibujo", tl.dibuja(5.7, 6.3))} d="M240 77 V105 H360 V132 M360 148 V200" pathLength={1} />

      {/* Objetivo */}
      <g className={cn("pop", tl.brota(0.3))}>
        <rect className="caja" x={198} y={47} width={84} height={30} rx={10} style={{ strokeOpacity: 0.35 }} />
        <circle className="trazo" cx={216} cy={62} r={8} />
        <circle className="trazo" cx={216} cy={62} r={4.5} />
        <circle cx={216} cy={62} r={1.6} fill="currentColor" />
        <rect className="relleno" x={230} y={59} width={38} height={6} rx={3} />
      </g>
      {CARTAS.map((x0, i) => (
        <circle key={`n${i}`} className={cn("nodo pop", tl.brota(1.6 + i * 0.15))} cx={x0 + 50} cy={140} r={8} />
      ))}

      {/* Indicadores: dos en meta, uno se desvía */}
      {CARTAS.map((x0, i) => (
        <g key={`c${i}`}>
          <g className={tl.ap(2.5 + i * 0.2, 2.9 + i * 0.2, "opacity:0;transform:translateY(8px)", "opacity:1;transform:translateY(0)")}>
            <rect className="caja" x={x0} y={200} width={100} height={92} rx={12} />
            <rect className="relleno" x={x0 + 12} y={214} width={44} height={5} rx={2.5} />
            <line className="meta" x1={x0 + 12} y1={252} x2={x0 + 88} y2={252} />
          </g>
          <path className={cn("chispa dibujo", tl.dibuja(3.2 + i * 0.35, 4.4 + i * 0.35))} d={CHISPAS[i]} pathLength={1} />
        </g>
      ))}
      <path className={cn("acento-trazo dibujo", tl.dibuja(5.3, 5.7))} style={{ strokeWidth: 2.4 }} d="M366 248 L370 252 L386 262 L398 270" pathLength={1} />
      <rect className={cn("borde", tl.aparece(5.6))} x={310} y={200} width={100} height={92} rx={12} />

      {/* Quién debe actuar */}
      <g className={cn("pop", tl.brota(6.1))}>
        <circle className="acento" cx={406} cy={204} r={13} />
        <circle cx={406} cy={200} r={3.5} fill="none" stroke="currentColor" strokeWidth={1.6} />
        <path d="M399 211 a7 6 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
      </g>
      {senal(tl, 406, 204, 6.5)}
    </>
  );

  return (
    <Escena tl={tl} alt={alt}>
      {contenido}
    </Escena>
  );
}
