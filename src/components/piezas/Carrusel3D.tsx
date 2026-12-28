"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Carrusel3DProps = {
  /** Una tarjeta por hijo. No sabe qué contienen. */
  children: React.ReactNode;
  /** Tiempo de cada tarjeta al centro, en ms. */
  ciclo?: number;
  className?: string;
};

type Posicion = "centro" | "derecha" | "izquierda" | "fondo";

function posicion(i: number, activo: number, total: number): Posicion {
  const d = (i - activo + total) % total;
  if (d === 0) return "centro";
  if (d === 1) return "derecha";
  if (d === total - 1) return "izquierda";
  return "fondo";
}

/**
 * Carrusel 3D (ADR 0003 · 2026-12-27): la tarjeta activa al centro, sus vecinas giradas a los lados y el
 * resto detrás; gira solo cada `ciclo` ms. Se detiene con el cursor encima o con el foco dentro, y no corre
 * fuera de pantalla. Un clic (o el foco del teclado) en una lateral la trae al centro; en táctil se desliza.
 * Las tarjetas quedan todas en el documento y en el árbol de accesibilidad. Con "reducir movimiento" no
 * gira y el CSS las pone en grilla. Las posiciones y el giro están en globals.css (`.carrusel-3d`).
 */
export function Carrusel3D({ children, ciclo = 5000, className }: Carrusel3DProps) {
  const tarjetas = Children.toArray(children);
  const total = tarjetas.length;
  const [activo, setActivo] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const pausa = useRef({ cursor: false, foco: false, fuera: true });
  const transcurrido = useRef(0);
  const inicioToque = useRef<number | null>(null);

  const ir = useCallback(
    (destino: number) => {
      transcurrido.current = 0;
      setActivo(((destino % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const el = raiz.current;
    if (!el || total < 2) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observador = new IntersectionObserver(([e]) => (pausa.current.fuera = !e.isIntersecting), { threshold: 0.4 });
    observador.observe(el);

    let ultimo: number | null = null;
    let cuadro = 0;
    const reloj = (t: number) => {
      const { cursor, foco, fuera } = pausa.current;
      if (ultimo !== null && !cursor && !foco && !fuera && !document.hidden && !quieto.matches) {
        transcurrido.current += t - ultimo;
        if (transcurrido.current >= ciclo) {
          transcurrido.current = 0;
          setActivo((a) => (a + 1) % total);
        }
      }
      ultimo = t;
      cuadro = requestAnimationFrame(reloj);
    };
    cuadro = requestAnimationFrame(reloj);
    return () => {
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    };
  }, [ciclo, total]);

  return (
    <div
      ref={raiz}
      className={cn("carrusel-3d select-none", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && (pausa.current.cursor = true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && (pausa.current.cursor = false)}
      onFocus={() => (pausa.current.foco = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) pausa.current.foco = false;
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") inicioToque.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (inicioToque.current === null) return;
        const dx = e.clientX - inicioToque.current;
        inicioToque.current = null;
        if (Math.abs(dx) > 40) ir(activo + (dx < 0 ? 1 : -1));
      }}
    >
      {tarjetas.map((tarjeta, i) => {
        const pos = posicion(i, activo, total);
        return (
          <div
            key={i}
            className="carrusel-3d__item"
            data-pos={pos}
            onClick={pos === "centro" ? undefined : () => ir(i)}
            onFocusCapture={pos === "centro" ? undefined : () => ir(i)}
          >
            {tarjeta}
          </div>
        );
      })}
    </div>
  );
}
