import Link from "next/link";
import { BotonPreferenciasCookies } from "@/components/analytics/BotonPreferenciasCookies";
import { Contenedor } from "@/components/ui/Contenedor";
import { cn } from "@/lib/cn";
import type { EnlaceNav, GrupoNav } from "@/lib/navegacion";

type FooterProps = {
  columnas: readonly GrupoNav[];
  legales: readonly EnlaceNav[];
  empresa: {
    marca: string;
    descriptor: string;
    logo: string;
    logoAlt: string;
  };
  textos: { pie: string; legal: string; derechos: string; cookies: string };
  anio: number;
};

const enlace =
  "inline-flex min-h-6 items-center rounded-control text-body-sm text-text-on-dark-muted transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse";

export function Footer({ columnas, legales, empresa, textos, anio }: FooterProps) {
  // Footer oscuro (ADR 0008). El logo pasa a blanco con un filtro: no hay versión clara del SVG.
  // Sin razón social, NIT, dirección, teléfono ni correo (decisión del usuario, 2026-12-27): los datos
  // del responsable quedan en la política de tratamiento, donde los exige la Ley 1581.
  return (
    <footer className="border-t border-on-dark/15 bg-bg-inverse pb-8 pt-12 sm:pt-14">
      <Contenedor>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] md:gap-8">
          <div className="max-w-prose-narrow">
            <img src={empresa.logo} alt={empresa.logoAlt} className="h-11 w-auto brightness-0 invert" draggable={false} />
            <p className="mt-2.5 text-body-sm leading-body text-text-on-dark-muted">{empresa.descriptor}</p>
          </div>

          <nav aria-label={textos.pie} className="contents">
            {columnas.map((columna) => (
              <div key={columna.titulo}>
                <p className="text-label font-semibold uppercase tracking-eyebrow text-text-on-dark">
                  {columna.titulo}
                </p>
                <ul className="mt-3 space-y-2">
                  {columna.enlaces.map((e) => (
                    <li key={e.ruta}>
                      <Link href={e.ruta} className={enlace}>
                        {e.etiqueta}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-on-dark/15 pt-6 sm:mt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label={textos.legal} className="flex flex-wrap gap-x-5 gap-y-2">
              {legales.map((e) => (
                <Link key={e.ruta} href={e.ruta} className={cn(enlace, "text-caption font-medium")}>
                  {e.etiqueta}
                </Link>
              ))}
              <BotonPreferenciasCookies etiqueta={textos.cookies} className={cn(enlace, "text-caption font-medium")} />
            </nav>
            <p className="text-caption text-text-on-dark-muted">
              © {anio} {empresa.marca}. {textos.derechos}
            </p>
          </div>
        </div>
      </Contenedor>
    </footer>
  );
}
