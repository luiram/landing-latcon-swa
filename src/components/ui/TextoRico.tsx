import { cn } from "@/lib/cn";

/** Un fragmento puede ir en la cursiva de marca (Libre Baskerville), en naranja, o en ambas. */
export type Fragmento = string | { texto: string; cursiva?: boolean; acento?: boolean };

/** Texto plano o una lista de fragmentos: "Inteligenc" + "IA" (naranja) + " al servicio…". */
export type TextoEnriquecido = string | readonly Fragmento[];

type TextoRicoProps = {
  texto: TextoEnriquecido;
  /** Sobre fondo oscuro el naranja es el de interfaz (7,3:1); sobre claro, el de texto (ADR 0002). */
  tono?: "normal" | "on-dark";
};

/** Pinta un texto enriquecido dentro de un título u otro texto. No define tamaño ni color base. */
export function TextoRico({ texto, tono = "normal" }: TextoRicoProps) {
  if (typeof texto === "string") return texto;
  return texto.map((f, i) =>
    typeof f === "string" ? (
      f
    ) : (
      <span
        key={i}
        className={cn(
          f.cursiva && "font-serif font-normal italic tracking-normal",
          f.acento && (tono === "on-dark" ? "text-accent" : "text-accent-text"),
        )}
      >
        {f.texto}
      </span>
    ),
  );
}

/** Versión en texto plano, para metadatos y atributos. */
export function textoPlano(texto: TextoEnriquecido): string {
  return typeof texto === "string" ? texto : texto.map((f) => (typeof f === "string" ? f : f.texto)).join("");
}
