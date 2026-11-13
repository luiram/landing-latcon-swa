"use client";

import Link from "next/link";

export default function Error({}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg-warm px-6 text-center">
      <p className="text-2xl font-semibold tracking-tight text-accent-text">Latcon</p>
      <h1 className="mt-4 text-xl font-semibold text-text-primary">Estamos teniendo un momento difícil</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-text-muted">
        No te preocupes: suele ser temporal. Puedes intentarlo de nuevo o volver al inicio. Si necesitas agendar con
        ayuda, escríbenos a contacto@latconservices.com.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent shadow-sm transition-[transform,filter] hover:scale-[1.03] hover:brightness-95"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="rounded-lg border border-border-subtle bg-bg-panel px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-blue-mid-1/35 hover:bg-bg-elevated"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
