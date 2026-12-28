import { cn } from "@/lib/cn";
import { Escena, LineaDeTiempo, acento, blanco, senal } from "./escena";

/**
 * Analítica e inteligencia: una red de nodos grande, de fondo, se enciende capa por capa mientras avanza el histórico;
 * luego se encoge hacia la esquina y da paso al pronóstico con su banda de confianza; el punto que cruza el umbral manda la señal.
 */

/** Red de 5 capas que ocupa el panel; al encogerse (escala .36 desde 40,40) queda arriba a la izquierda. */
const CAPAS = [
  { x: 80, ys: [120, 180, 240] },
  { x: 160, ys: [90, 150, 210, 270] },
  { x: 240, ys: [70, 125, 180, 235, 290] },
  { x: 320, ys: [90, 150, 210, 270] },
  { x: 400, ys: [150, 210] },
];

const APAGADO = `stroke:${blanco(30)};fill:var(--color-bg-inverse)`;
const ENCENDIDO = `stroke:var(--color-accent);fill:${acento(35)}`;

export function Analitica({ alt }: { alt: string }) {
  const tl = new LineaDeTiempo("analitica", {
    ".red": "transform-origin:40px 40px",
    ".arista": "stroke-width:1.25",
    ".nodo": "stroke-width:2",
    ".umbral": "stroke-width:1.25;stroke-dasharray:5 6",
    ".hoy": "stroke:currentColor;stroke-opacity:.28;stroke-width:1.25;stroke-dasharray:3 5",
    ".historia": "fill:none;stroke:currentColor;stroke-width:2.75;stroke-linecap:round;stroke-linejoin:round",
    ".pronostico": "fill:none;stroke:var(--color-accent);stroke-width:2.75;stroke-linecap:round",
    ".banda": "fill:var(--color-accent);transform-origin:270px 194px",
    ".enlace": "fill:none;stroke:currentColor;stroke-opacity:.3;stroke-width:1.25;stroke-dasharray:3 5",
  });

  const red = tl.fijo(
    tl.anim("0%{transform:scale(1);opacity:0}3%,30%{transform:scale(1);opacity:.7}40%,97%{transform:scale(.36);opacity:1}100%{transform:scale(1);opacity:0}", "cubic-bezier(.65,0,.35,1)"),
    "transform:scale(.36)",
  );
  // Cada capa se enciende al ritmo del histórico; las aristas que llegan a ella, con ella
  const capas = CAPAS.map((_, i) => tl.ap(0.4 + i * 0.5, 0.7 + i * 0.5, APAGADO, ENCENDIDO));
  const aristas = CAPAS.map((_, i) => tl.ap(0.4 + i * 0.5, 0.7 + i * 0.5, `stroke:${blanco(10)}`, `stroke:${acento(30)}`));

  const contenido = (
    <>
      <line className={cn("umbral", tl.ap(5.6, 5.9, `stroke:${blanco(22)}`, `stroke:${acento(50)}`))} x1={40} y1={140} x2={440} y2={140} />

      {/* Modelo: red de nodos, de fondo */}
      <g className={cn("red", red)}>
        {CAPAS.flatMap((capa, i) =>
          i === 0
            ? []
            : CAPAS[i - 1].ys.flatMap((y1) =>
                capa.ys.map((y2) => <line key={`a${i}-${y1}-${y2}`} className={cn("arista", aristas[i])} x1={CAPAS[i - 1].x} y1={y1} x2={capa.x} y2={y2} />),
              ),
        )}
        {CAPAS.flatMap((capa, i) => capa.ys.map((y) => <circle key={`n${i}-${y}`} className={cn("nodo", capas[i])} cx={capa.x} cy={y} r={9} />))}
      </g>
      <path className={cn("enlace", tl.aparece(3.9))} d="M182 93 C234 98 262 134 270 186" />

      {/* Hoy */}
      <line className={cn("hoy", tl.aparece(2.6))} x1={270} y1={40} x2={270} y2={310} />

      {/* Histórico, por encima de la red */}
      <path
        className={cn("historia dibujo", tl.dibuja(0.3, 2.8))}
        pathLength={1}
        d="M40 232 C60 225 70 214 90 218 C110 222 118 236 140 230 C162 224 168 204 190 206 C212 208 220 220 240 212 C255 206 262 196 270 194"
      />

      {/* Pronóstico y banda de confianza */}
      <path
        className={cn("banda", tl.ap(4.5, 6.2, "opacity:0;transform:scaleX(0)", "opacity:.16;transform:scaleX(1)"))}
        d="M270 194 C300 184 330 150 360 122 C385 98 405 80 440 64 L440 138 C405 142 380 152 355 166 C325 181 300 192 270 194 Z"
      />
      <path className={cn("pronostico dibujo", tl.dibuja(4.3, 6.0))} pathLength={1} d="M270 194 C300 188 320 170 345 150 C370 130 400 112 440 98" />
      <circle className={tl.aparece(2.6)} cx={270} cy={194} r={4.5} fill="currentColor" />

      {/* Cruce del umbral: el punto manda la señal */}
      {senal(tl, 357, 140, 6.0)}
      <circle className={cn("acento pop", tl.brota(5.6, 5.9))} cx={357} cy={140} r={6} />
    </>
  );

  return (
    <Escena tl={tl} alt={alt}>
      {contenido}
    </Escena>
  );
}
