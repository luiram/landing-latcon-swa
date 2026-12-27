import { cn } from "@/lib/cn";
import { Escena, LineaDeTiempo, pct, senal } from "./escena";

/**
 * Información y visibilidad: datos sueltos se reúnen en cuatro fuentes (sensor, hoja de cálculo, celular, base de datos),
 * fluyen hacia un tablero que se arma y el indicador que pide una decisión se enciende y manda la señal.
 */

const FUENTES = [80, 150, 220, 290];
const DESTINOS = [140, 170, 200, 230];
const SUELTOS = [[190, 70], [300, 60], [410, 90], [150, 120], [360, 140], [250, 180], [420, 210], [180, 250], [310, 240], [400, 300], [230, 300], [130, 190]];
const BARRAS = [[266, 44], [290, 70], [314, 36], [338, 88]];

const GLIFOS = [
  (cy: number) => (
    <>
      <circle cx={78} cy={cy + 5} r={2.6} fill="currentColor" fillOpacity={0.8} />
      <path className="trazo" d={`M71 ${cy} a10 10 0 0 1 14 0`} />
      <path className="trazo" d={`M67 ${cy - 5} a15 15 0 0 1 22 0`} />
    </>
  ),
  (cy: number) => (
    <>
      <rect className="trazo" x={68} y={cy - 9} width={20} height={18} rx={2} />
      <path className="trazo" d={`M68 ${cy - 3}H88M68 ${cy + 3}H88M75 ${cy - 9}V${cy + 9}M81 ${cy - 9}V${cy + 9}`} />
    </>
  ),
  (cy: number) => (
    <>
      <rect className="trazo" x={72} y={cy - 11} width={12} height={22} rx={2.5} />
      <path className="trazo" d={`M76 ${cy + 6}H80`} />
    </>
  ),
  (cy: number) => (
    <>
      <ellipse className="trazo" cx={78} cy={cy - 7} rx={9} ry={3.5} />
      <path className="trazo" d={`M69 ${cy - 7}V${cy + 7}a9 3.5 0 0 0 18 0V${cy - 7}M69 ${cy}a9 3.5 0 0 0 18 0`} />
    </>
  ),
];

export function Informacion({ alt }: { alt: string }) {
  const tl = new LineaDeTiempo("informacion", {
    ".flujo": "fill:none;stroke:currentColor;stroke-opacity:.1;stroke-width:1.25",
    ".particula": "fill:none;stroke:currentColor;stroke-width:4;stroke-linecap:round;stroke-dasharray:.035 2;opacity:0",
    ".disperso": "fill:currentColor;opacity:0",
    ".barra": "fill:currentColor;fill-opacity:.5;transform-box:fill-box;transform-origin:50% 100%",
    ".linea": "fill:none;stroke:currentColor;stroke-opacity:.8;stroke-width:2.25;stroke-linecap:round",
    ".dona-base": "fill:none;stroke:currentColor;stroke-opacity:.12;stroke-width:6",
    ".dona": "fill:none;stroke:currentColor;stroke-opacity:.7;stroke-width:6",
  });
  const flujos = FUENTES.map((cy, i) => `M98 ${cy} C170 ${cy} 180 ${DESTINOS[i]} 250 ${DESTINOS[i]}`);

  const contenido = (
    <>
      {flujos.map((d, i) => (
        <path key={`f${i}`} d={d} pathLength={1} className={cn("flujo dibujo", tl.dibuja(1.7 + i * 0.1, 2.4 + i * 0.1))} />
      ))}
      {flujos.flatMap((d, i) =>
        [0, 1, 2, 3].map((k) => {
          const a = 2.3 + i * 0.18 + k * 0.75;
          const b = a + 0.8;
          const c = tl.anim(
            `0%,${pct(a)}{stroke-dashoffset:.035;opacity:0}${pct(a + 0.02)}{opacity:1}${pct(b)}{stroke-dashoffset:-1;opacity:1}${pct(b + 0.02)},100%{stroke-dashoffset:-1;opacity:0}`,
            "linear",
          );
          return <path key={`p${i}${k}`} d={d} pathLength={1} className={cn("particula", c)} />;
        }),
      )}

      {/* Datos sueltos que se reúnen en sus fuentes */}
      {SUELTOS.map(([x, y], k) => {
        const cy = FUENTES[k % 4];
        const t = `transform:translate(${x - 78}px,${y - cy}px)`;
        const a = 1 + k * 0.4;
        const c = tl.anim(
          `0%{${t};opacity:0}${a + 3}%{${t};opacity:.75}${8 + k * 0.3}%{${t};opacity:.75}${15 + k * 0.2}%{transform:translate(0,0);opacity:.9}${17 + k * 0.2}%,100%{transform:translate(0,0);opacity:0}`,
          "cubic-bezier(.65,0,.35,1)",
        );
        return <circle key={`d${k}`} className={cn("disperso", c)} cx={78} cy={cy} r={3.5} />;
      })}

      {/* Fuentes */}
      {FUENTES.map((cy, i) => (
        <g key={`s${i}`} className={cn("pop", tl.brota(1.3 + i * 0.12))}>
          <rect className="caja" x={58} y={cy - 20} width={40} height={40} rx={10} />
          {GLIFOS[i](cy)}
        </g>
      ))}

      {/* Tablero que se arma */}
      <g className={tl.aparece(3.0)}>
        <rect className="caja" x={250} y={70} width={190} height={230} rx={12} />
        <rect className="relleno" x={266} y={86} width={56} height={6} rx={3} />
        <rect className="relleno-suave" x={396} y={86} width={28} height={6} rx={3} />
        <line x1={266} y1={162} x2={424} y2={162} stroke="currentColor" strokeOpacity={0.1} />
      </g>
      <path
        className={cn("linea dibujo", tl.dibuja(3.7, 5.0))}
        pathLength={1}
        d="M266 150 C290 142 300 122 320 128 C340 134 350 114 372 112 C392 110 404 102 424 98"
      />
      {BARRAS.map(([x, h], i) => (
        <rect
          key={`b${i}`}
          className={cn("barra", tl.ap(3.4 + i * 0.2, 4.1 + i * 0.2, "transform:scaleY(0)", "transform:scaleY(1)", "cubic-bezier(.3,1.3,.5,1)"))}
          x={x}
          y={284 - h}
          width={16}
          height={h}
          rx={3}
        />
      ))}
      <circle className={cn("dona-base", tl.aparece(3.2))} cx={398} cy={246} r={20} />
      <circle
        className={cn("dona", tl.ap(4.2, 5.4, "stroke-dasharray:0 1", "stroke-dasharray:.68 1", "ease-in-out"))}
        cx={398}
        cy={246}
        r={20}
        pathLength={1}
        transform="rotate(-90 398 246)"
      />

      {/* La decisión: el indicador que importa se enciende y manda la señal */}
      <rect className={cn("acento", tl.aparece(5.8))} x={338} y={196} width={16} height={88} rx={3} />
      {senal(tl, 346, 196, 6.2)}
    </>
  );

  return (
    <Escena tl={tl} alt={alt}>
      {contenido}
    </Escena>
  );
}
