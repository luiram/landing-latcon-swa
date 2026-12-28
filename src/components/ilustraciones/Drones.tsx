import { cn } from "@/lib/cn";
import { Escena, LineaDeTiempo, pct, senal } from "./escena";

/**
 * Drones: unos pocos pasos cubren apenas una esquina del lote; el dron lo recorre completo en pasadas de ida y vuelta,
 * revela el mapa del cultivo y la zona que necesita atención se encierra y manda la señal.
 */

const RUTA = [[60, 90], [420, 90], [420, 150], [60, 150], [60, 210], [420, 210], [420, 270], [60, 270]];
const T0 = 1.6;
const DURACION = 4.8;
const LARGO = 4 * 360 + 3 * 60;
/** Centro de la zona que necesita atención. */
const ZONA = { x: 300, y: 172 };
const PASOS = [[80, 288], [92, 279], [104, 273], [116, 264], [128, 258], [140, 249]];

/** Mapa de 12 × 8 celdas: vigor suave en gris y la zona en acento; cada pasada del dron revela dos filas. */
const CELDAS = Array.from({ length: 8 * 12 }, (_, i) => {
  const r = Math.floor(i / 12);
  const c = i % 12;
  const cx = 75 + 30 * c;
  const cy = 75 + 30 * r;
  const dist = Math.hypot((cx - ZONA.x) / 1.25, cy - ZONA.y);
  const enZona = dist < 46;
  const vigor = 0.11 + 0.05 * Math.sin(cx / 37 + cy / 53) + 0.04 * Math.cos(cx / 23 - cy / 31);
  const pasada = Math.floor(r / 2);
  const recorrido = pasada * 420 + (pasada % 2 === 0 ? cx - 60 : 420 - cx);
  return { cx, cy, enZona, opacidad: Number((enZona ? 0.95 - dist / 70 : vigor).toFixed(3)), t: T0 + (DURACION * recorrido) / LARGO };
});

/** Vuelo del dron: velocidad constante por la ruta; al terminar sale del lote. */
function framesVuelo() {
  const tr = ([x, y]: number[]) => `transform:translate(${x}px,${y}px)`;
  let acumulado = 0;
  let frames = `0%,${pct(T0 - 0.2)}{${tr(RUTA[0])};opacity:0}${pct(T0)}{${tr(RUTA[0])};opacity:1}`;
  for (let j = 1; j < RUTA.length; j++) {
    acumulado += Math.hypot(RUTA[j][0] - RUTA[j - 1][0], RUTA[j][1] - RUTA[j - 1][1]);
    frames += `${pct(T0 + (DURACION * acumulado) / LARGO)}{${tr(RUTA[j])};opacity:1}`;
  }
  return frames + `${pct(T0 + DURACION + 0.4)},100%{transform:translate(240px,330px);opacity:0}`;
}

export function Drones({ alt }: { alt: string }) {
  const tl = new LineaDeTiempo("drones", {
    ".lote": "fill:currentColor;fill-opacity:.02;stroke:currentColor;stroke-opacity:.2;stroke-width:1",
    ".celda": "fill:currentColor",
    ".paso": "fill:currentColor;fill-opacity:.55;opacity:0",
    ".huella": `fill:color-mix(in srgb, var(--color-accent) 7%, transparent);stroke:color-mix(in srgb, var(--color-accent) 60%, transparent);stroke-width:1.25;stroke-dasharray:4 4`,
    ".rotor": "fill:color-mix(in srgb, var(--color-bg-inverse) 90%, transparent);stroke:currentColor;stroke-width:1.6",
    ".brazo": "stroke:currentColor;stroke-width:2.2;stroke-linecap:round",
  });
  const dron = tl.fijo(tl.anim(framesVuelo(), "linear"), "transform:translate(60px,270px)");

  const contenido = (
    <>
      <rect className="lote" x={60} y={60} width={360} height={240} rx={14} />
      {CELDAS.map((c, i) => (
        <rect
          key={i}
          className={cn(c.enZona ? "acento" : "celda", tl.aparece(c.t, c.t + 0.35))}
          x={c.cx - 14}
          y={c.cy - 14}
          width={28}
          height={28}
          rx={3}
          fillOpacity={c.opacidad}
        />
      ))}

      {/* Recorrido a pie: pocos pasos que cubren una esquina */}
      {PASOS.map(([x, y], k) => (
        <circle key={`p${k}`} className={cn("paso", tl.anim(`0%,${2 + k * 2}%{opacity:0}${3 + k * 2}%,13%{opacity:.8}17%,100%{opacity:0}`))} cx={x} cy={y} r={2.6} />
      ))}

      {/* Zona que necesita atención */}
      <ellipse
        className={cn("acento-trazo dibujo", tl.dibuja(6.4, 7.1))}
        style={{ strokeWidth: 1.75 }}
        cx={ZONA.x}
        cy={ZONA.y}
        rx={60}
        ry={74}
        pathLength={1}
        transform={`rotate(-90 ${ZONA.x} ${ZONA.y})`}
      />
      {senal(tl, ZONA.x, ZONA.y, 6.9)}

      {/* Dron visto desde arriba, con la huella de la cámara */}
      <g className={dron}>
        <rect className="huella" x={-30} y={-30} width={60} height={60} rx={6} />
        <line className="brazo" x1={-11} y1={-11} x2={11} y2={11} />
        <line className="brazo" x1={11} y1={-11} x2={-11} y2={11} />
        {[[-12, -12], [12, -12], [-12, 12], [12, 12]].map(([x, y]) => (
          <circle key={`${x}${y}`} className="rotor" cx={x} cy={y} r={7} />
        ))}
        <rect x={-6} y={-6} width={12} height={12} rx={3} fill="currentColor" />
        <circle className="acento" cx={0} cy={0} r={2} />
      </g>
    </>
  );

  return (
    <Escena tl={tl} alt={alt} rejilla={false}>
      {contenido}
    </Escena>
  );
}
