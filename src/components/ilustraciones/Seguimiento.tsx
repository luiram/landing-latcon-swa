import { cn } from "@/lib/cn";
import { Escena, LineaDeTiempo, pct, senal } from "./escena";

/**
 * Seguimiento y control: un mensaje que se escribe ("la palabra") da paso a registros con responsable, hora, foto
 * y ubicación, que se verifican uno a uno; una traza une a los responsables y el último registro manda la señal.
 */

const FILAS = [64, 126, 188, 250];

export function Seguimiento({ alt }: { alt: string }) {
  const tl = new LineaDeTiempo("seguimiento", {
    ".flash": "fill:currentColor;opacity:0",
    ".check": "fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round",
    ".traza": "stroke:currentColor;stroke-opacity:.3;stroke-width:1.5",
  });

  const burbuja = tl.fijo(tl.anim("0%,1%{opacity:0;transform:translateY(6px)}5%,13%{opacity:1;transform:translateY(0)}17%,100%{opacity:0;transform:translateY(-6px)}"), "opacity:0");

  const contenido = (
    <>
      {/* Traza que une a los responsables */}
      {[[99, 137], [161, 199], [223, 261]].map(([y1, y2], i) => (
        <line key={`t${i}`} className={cn("traza dibujo", tl.dibuja(2.8 + i * 1.1, 3.2 + i * 1.1))} x1={96} y1={y1} x2={96} y2={y2} pathLength={1} />
      ))}

      {/* La palabra: un mensaje que se escribe */}
      <g className={burbuja}>
        <path
          d="M84 64 H176 a14 14 0 0 1 14 14 V90 a14 14 0 0 1 -14 14 H98 L84 114 L88 104 H84 a14 14 0 0 1 -14 -14 V78 a14 14 0 0 1 14 -14 Z"
          fill="currentColor"
          fillOpacity={0.05}
          stroke="currentColor"
          strokeOpacity={0.4}
        />
        {[110, 130, 150].map((x, i) => (
          <circle
            key={x}
            className={tl.anim(`0%,${4 + i * 1.5}%{opacity:.25}${7 + i * 1.5}%{opacity:1}${10 + i * 1.5}%,100%{opacity:.25}`)}
            cx={x}
            cy={84}
            r={3.5}
            fill="currentColor"
            fillOpacity={0.7}
          />
        ))}
      </g>

      {/* Registros: responsable, hora, foto, ubicación y verificación */}
      {FILAS.map((y, i) => {
        const yc = y + 23;
        const t0 = 1.6 + i * 1.1;
        return (
          <g key={`r${i}`}>
            <g className={tl.ap(t0, t0 + 0.4, "opacity:0;transform:translateX(-12px)", "opacity:1;transform:translateX(0)", "cubic-bezier(.2,.8,.3,1)")}>
              <rect className="caja" x={70} y={y} width={340} height={46} rx={10} />
              <circle className="tinta" cx={96} cy={yc} r={12} stroke="currentColor" strokeOpacity={0.45} strokeWidth={1.5} />
              <circle className="trazo" cx={96} cy={yc - 3} r={3.5} />
              <path className="trazo" d={`M89 ${yc + 7} a7 6 0 0 1 14 0`} />
              <rect className="relleno" x={120} y={yc - 9} width={120 - i * 12} height={6} rx={3} />
              <rect className="relleno-suave" x={120} y={yc + 4} width={80 + i * 8} height={5} rx={2.5} />
              <circle className="trazo" cx={268} cy={yc} r={8} />
              <path className="trazo" d={`M268 ${yc - 5}V${yc}H272`} />
              <rect className="trazo" x={296} y={yc - 7} width={20} height={14} rx={3} />
              <circle className="trazo" cx={306} cy={yc} r={3.6} />
              <path className="trazo" d={`M340 ${yc + 9} C334 ${yc + 2} 333 ${yc - 1} 333 ${yc - 3} a7 7 0 0 1 14 0 c0 2 -1 5 -7 12 Z`} />
              <circle cx={340} cy={yc - 3} r={2} fill="currentColor" fillOpacity={0.6} />
              <circle cx={384} cy={yc} r={12} fill="none" stroke="currentColor" strokeOpacity={0.25} strokeWidth={1.5} />
            </g>
            <rect
              className={cn("flash", tl.anim(`0%,${pct(t0 + 0.55)}{opacity:0}${pct(t0 + 0.61)}{opacity:.85}${pct(t0 + 0.85)},100%{opacity:0}`))}
              x={293}
              y={yc - 11}
              width={26}
              height={22}
              rx={4}
            />
            <circle className={cn("acento pop", tl.brota(t0 + 0.8))} cx={384} cy={yc} r={12} />
            <path className={cn("check dibujo", tl.dibuja(t0 + 1.0, t0 + 1.3))} d={`M378 ${yc} l4 4 l8 -8`} pathLength={1} />
          </g>
        );
      })}

      {senal(tl, 384, 273, 6.3)}
    </>
  );

  return (
    <Escena tl={tl} alt={alt}>
      {contenido}
    </Escena>
  );
}
