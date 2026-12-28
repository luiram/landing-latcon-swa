import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Base de las ilustraciones animadas del hero de los servicios (ADR 0003, 2026-12-27).
 * SVG con animaciones CSS, sin JavaScript en el navegador: cada ilustración arma sus keyframes al renderizar
 * en el servidor con `LineaDeTiempo` y los entrega en un <style> propio, con clases bajo `il-<nombre>`.
 * Colores solo de tokens: `currentColor` es `--color-on-dark` (la escena lleva `text-on-dark`), el acento y el fondo inverso.
 * Con movimiento reducido se ve el estado final, quieto.
 */

/** Duración del ciclo común, en segundos. */
const CICLO_S = 10;

/** Blanco sobre oscuro o acento al p %, para keyframes que cambian de color. */
export const blanco = (p: number) => `color-mix(in srgb, var(--color-on-dark) ${p}%, transparent)`;
export const acento = (p: number) => `color-mix(in srgb, var(--color-accent) ${p}%, transparent)`;

/** Segundos del ciclo a porcentaje de keyframe. */
export const pct = (t: number) => `${Number((t * (100 / CICLO_S)).toFixed(2))}%`;

/** Estilos comunes a todas las escenas (se anteponen con la clase raíz). */
const ESTATICO: Record<string, string> = {
  ".trazo": "fill:none;stroke:currentColor;stroke-opacity:.6;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round",
  ".caja": "fill:currentColor;fill-opacity:.04;stroke:currentColor;stroke-opacity:.16;stroke-width:1",
  ".relleno": "fill:currentColor;fill-opacity:.35",
  ".relleno-suave": "fill:currentColor;fill-opacity:.16",
  ".tinta": "fill:var(--color-bg-inverse)",
  ".acento": "fill:var(--color-accent)",
  ".acento-trazo": "fill:none;stroke:var(--color-accent);stroke-width:2;stroke-linecap:round;stroke-linejoin:round",
  ".dibujo": "stroke-dasharray:1",
  ".pop": "transform-box:fill-box;transform-origin:center",
  ".onda": "fill:none;stroke:var(--color-accent);stroke-width:1.75;transform-box:fill-box;transform-origin:center;opacity:0",
};

/**
 * Arma las animaciones de una escena. Cada método devuelve la clase que hay que poner en el elemento.
 * El estado quieto (y el que queda si el navegador no anima) es el último cuadro.
 */
export class LineaDeTiempo {
  readonly raiz: string;
  /** Clase del grupo que entra y sale al principio y al final del ciclo. */
  readonly todo: string;
  private readonly estatico: string[] = [];
  private readonly fijos: string[] = [];
  private readonly reglas: string[] = [];
  private n = 0;

  constructor(nombre: string, estilos: Record<string, string> = {}) {
    this.raiz = `il-${nombre}`;
    for (const [sel, decl] of Object.entries({ ...ESTATICO, ...estilos })) this.estatico.push(`.${this.raiz} ${sel}{${decl}}`);
    this.todo = this.anim("0%{opacity:0}2%,88%{opacity:1}96%,100%{opacity:0}", "linear");
  }

  /** Keyframes propios, en porcentajes del ciclo. */
  anim(frames: string, easing = "ease-out"): string {
    const c = `a${this.n++}`;
    this.reglas.push(`@keyframes ${this.raiz}-${c}{${frames}}`, `.${this.raiz} .${c}{animation:${this.raiz}-${c} ${CICLO_S}s ${easing} infinite}`);
    return c;
  }

  /** Estado quieto de una clase cuando no coincide con su estilo base. */
  fijo(clase: string, decl: string): string {
    this.fijos.push(`.${this.raiz} .${clase}{${decl}}`);
    return clase;
  }

  /** Pasa de `desde` a `hasta` entre ta y tb (segundos) y se queda así hasta el final del ciclo. */
  ap(ta: number, tb: number, desde: string, hasta: string, easing?: string): string {
    return this.fijo(this.anim(`0%,${pct(ta)}{${desde}}${pct(tb)},97%{${hasta}}100%{${desde}}`, easing), hasta);
  }

  aparece(ta: number, tb = ta + 0.4) {
    return this.ap(ta, tb, "opacity:0", "opacity:1");
  }

  /** Dibuja un trazo con `pathLength={1}` y la clase `dibujo`. */
  dibuja(ta: number, tb: number) {
    return this.ap(ta, tb, "stroke-dashoffset:1", "stroke-dashoffset:0", "ease-in-out");
  }

  /** Aparece creciendo con un leve rebote; el elemento lleva la clase `pop`. */
  brota(ta: number, tb = ta + 0.4) {
    return this.ap(ta, tb, "opacity:0;transform:scale(.4)", "opacity:1;transform:scale(1)", "cubic-bezier(.3,1.5,.5,1)");
  }

  css(): string {
    return [
      ...this.estatico,
      ...this.fijos,
      ...this.reglas,
      `@media (prefers-reduced-motion: reduce){.${this.raiz} *{animation:none!important}}`,
    ].join("");
  }
}

/**
 * Señal que manda el punto clave: tres ondas escalonadas, dos veces.
 * Es una función y no un componente: sus clases tienen que existir antes de que `Escena` pida el CSS.
 */
export function senal(tl: LineaDeTiempo, cx: number, cy: number, desde: number) {
  return (
    <>
      {[0, 0.3, 0.6].map((d, i) => {
        const a = (desde + d) * 10;
        const f = (v: number) => `${Number(v.toFixed(2))}%`;
        const c = tl.anim(
          `0%,${f(a)}{opacity:0;transform:scale(1)}${f(a + 0.5)}{opacity:.95}${f(a + 10)}{opacity:0;transform:scale(4)}` +
            `${f(a + 10.5)},${f(a + 13)}{opacity:0;transform:scale(1)}${f(a + 13.5)}{opacity:.95}${f(a + 23)},100%{opacity:0;transform:scale(4)}`,
        );
        if (i === 0) tl.fijo(c, "opacity:.5;transform:scale(2)");
        return <circle key={i} className={cn("onda", c)} cx={cx} cy={cy} r={7} />;
      })}
    </>
  );
}

/** Rejilla de fondo común. */
export function Rejilla() {
  return (
    <g stroke="currentColor" strokeOpacity={0.06}>
      {[100, 160, 220, 280].map((y) => (
        <line key={y} x1={40} y1={y} x2={440} y2={y} />
      ))}
    </g>
  );
}

type EscenaProps = {
  tl: LineaDeTiempo;
  alt: string;
  /** Contenido ya armado: sus clases deben existir antes de pedir el CSS. */
  children: ReactNode;
  rejilla?: boolean;
};

/** Marco común: panel de 480 × 360 con borde suave sobre la tarjeta oscura. */
export function Escena({ tl, alt, children, rejilla = true }: EscenaProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label={alt}
      className={cn("block h-auto w-full rounded-card border border-on-dark/12 bg-on-dark/4 text-on-dark", tl.raiz)}
    >
      <style dangerouslySetInnerHTML={{ __html: tl.css() }} />
      {rejilla ? <Rejilla /> : null}
      <g className={tl.todo}>{children}</g>
    </svg>
  );
}
