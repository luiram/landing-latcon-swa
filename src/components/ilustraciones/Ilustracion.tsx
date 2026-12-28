import { Analitica } from "./Analitica";
import { Drones } from "./Drones";
import { Gestion } from "./Gestion";
import { Informacion } from "./Informacion";
import { Seguimiento } from "./Seguimiento";

/**
 * Ilustraciones animadas que el contenido pide por nombre, como los íconos (ADR 0003, 2026-12-27).
 * Son recursos visuales sin texto: el contenido solo pasa el nombre y la descripción para lectores de pantalla.
 * Para sumar una, se crea su archivo en esta carpeta y se registra aquí.
 */
const ILUSTRACIONES = {
  informacion: Informacion,
  seguimiento: Seguimiento,
  analitica: Analitica,
  gestion: Gestion,
  drones: Drones,
} as const;

export type NombreIlustracion = keyof typeof ILUSTRACIONES;

export type DatosIlustracion = {
  nombre: NombreIlustracion;
  /** Descripción corta para lectores de pantalla; no se ve en la página. */
  alt: string;
};

export function Ilustracion({ nombre, alt }: DatosIlustracion) {
  const Escena = ILUSTRACIONES[nombre];
  return <Escena alt={alt} />;
}
