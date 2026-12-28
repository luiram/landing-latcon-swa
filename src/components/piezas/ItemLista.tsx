import { Check } from "lucide-react";

type ItemListaProps = {
  children: React.ReactNode;
  /** `punto`: viñeta de acento. `check`: lo que incluye un servicio (tarjeta lateral). */
  marca?: "punto" | "check";
};

/** Elemento de una lista con viñeta de acento. Va dentro de un `<ul>`. */
export function ItemLista({ children, marca = "punto" }: ItemListaProps) {
  if (marca === "check") {
    return (
      <li className="flex gap-2.5">
        <Check className="mt-1 size-3.5 shrink-0 text-accent-text" strokeWidth={2.2} aria-hidden />
        <span>{children}</span>
      </li>
    );
  }
  return (
    <li className="flex gap-2">
      <span className="text-accent-text" aria-hidden>
        ·
      </span>
      <span>{children}</span>
    </li>
  );
}
