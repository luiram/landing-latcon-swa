# CLAUDE.md · Sitio web LATCON

Sitio de LATIN CONSULTING SERVICES SAS en latconservices.com. Se está convirtiendo la landing publicada en un sitio de 15 páginas (ADR 0008 y 0009), en la rama `sitio-web`. La landing anterior está etiquetada como `landing-v1`; el sitio se publicó el 2026-12-27.

## Documentos que mandan

No son sugerencias: son decisiones tomadas. Si algo parece equivocado, se discute antes de implementarlo; no se cambia por cuenta propia.

- [docs/recomendaciones-sitio.md](docs/recomendaciones-sitio.md) — mapa original de 21 páginas y sistema de diseño en 3 capas. La escalera y las 3 familias se reemplazaron por 4 frentes (ADR 0008)
- [docs/contenido-sitio.md](docs/contenido-sitio.md) — el copy de cada página y las 3 reglas de redacción de la escalera
- [docs/objetivos-paginas.md](docs/objetivos-paginas.md) — a quién le habla el sitio, el objetivo de cada sección, los detonantes por sector, qué se publica y qué se reserva (ADR 0009). Todo texto nuevo se revisa contra él
- [docs/brief-drones.md](docs/brief-drones.md) — línea de drones
- [docs/buenas-practicas-desarrollo.md](docs/buenas-practicas-desarrollo.md) — procedimiento de desarrollo LATCON
- [docs/decisiones/](docs/decisiones/) — ADR: por qué se decidió cada cosa
- [docs/lanzamiento.md](docs/lanzamiento.md) — orden y comprobaciones del lanzamiento (paso 8b)
- [docs/utm.md](docs/utm.md) — convención de UTM y eventos de GA4: todo enlace o QR externo la sigue
- [MEMORY.md](MEMORY.md) — bitácora de la landing (agenda, correo, Azure, SEO)

## Reglas que no se renegocian

1. Construir en este repositorio, este dominio y este código base. La landing pasa a ser el home; no crear un sitio paralelo.
2. Dejar el home más corto que la landing `landing-v1`: menos de 6.130 px de alto a 1440 px y menos de 992 palabras en `<main>`.
3. No escribir hex, `rgb()`, `rgba()` ni colores de la paleta de Tailwind fuera de `src/app/globals.css`. Usar los tokens. Verificar con `npm run check:tokens`.
4. No crear un componente que conozca su contenido. Pasar el contenido como props. Antes de crear un componente, comprobar que ninguno existente sirva con otra variante.
5. Dar a cada sección variante `compact` (home) y `full` (interiores), salvo las excepciones del ADR 0003.
6. No inventar cifras, porcentajes ni testimonios. Hoy no hay ningún caso publicable. Las páginas no llevan cifras del sector ni fechas o plazos de normas: la urgencia va como mensaje general y las cifras, en un futuro blog (ADR 0009).
7. No nombrar clientes. No mencionar AgriCount en ninguna forma.
8. Titular toda página de frente y de sector como "de X a Y", nunca con una categoría; el nombre del frente o del sector va como antetítulo (ADR 0008). Ni las páginas de frente ni drones llevan "Otros frentes" (2026-11-15).

## Cómo se trabaja

Ocho pasos con compuerta. No avanzar al siguiente sin aprobación del anterior. Cada paso aprobado cierra con un commit.

| # | Paso |
|---|---|
| 0 | Inventario del repositorio |
| 1 | Tokens extraídos del CSS actual, `CLAUDE.md` y primeros ADR |
| 2 | Chasis: header con menú de 3 familias, footer legal, layout de página |
| 3 | Las 8 secciones con sus variantes: Hero · GridDeTarjetas · TextoConImagen · Timeline · NavAnclas · FranjaPrueba · EscaleraContextual · BandaCTA |
| 4 | Home ensamblado |
| 5 | `/sectores/energia-petroleo-gas` sin crear ningún componente nuevo (prueba del sistema) |
| 6 | Resto de sectores y páginas de solución |
| 7 | Instrumentación (UTM, analítica), SEO por página, páginas legales |
| 8 | Revisión final y lanzamiento. Después: traducción a EN, PT y FR |

- Entregar un paso por sesión. No adelantar pasos siguientes.
- Presentar el plan antes de escribir código en cambios estructurales.
- Avisar si un pedido contradice los documentos de `docs/`.
- Construir solo en español. Congelar EN, PT y FR hasta después del lanzamiento (ADR 0004).
- Al cerrar cada paso, actualizar "Estado actual" en el mismo commit.

## Estado actual

Actualizado: 2026-12-28 · Rama `sitio-web` (también en GitHub, sin PR) · En curso: **paso 8b**

| Paso | Estado | Commit |
|---|---|---|
| 0 · Inventario | Aprobado | — (informe, sin cambios) |
| 1 · Tokens, `CLAUDE.md`, ADR | Aprobado | `6d8975e` |
| 2 · Chasis | Aprobado | `7ae5649` |
| 3 · Las 8 secciones | Aprobado. Home rearmado con las secciones, mismo contenido; catálogo en `/catalogo` (eliminado en 8a) | `169bf4f` |
| 4 · Home ensamblado | Aprobado. Secuencia de §1.5, contenido en `src/config/sitio/inicio.ts`; sale `About` | `f720cf5` |
| 5 · `/sectores/energia-petroleo-gas` | Aprobado. Armada sin crear ni modificar componentes; contenido en `src/config/sitio/sectores.ts`. Tres hallazgos en el ADR 0003 | `c650421` |
| 6a · Hallazgos del paso 5 y sectores | Aprobado. Los 4 sectores con una sola ruta (`/sectores/[sector]`) y `/sectores` | `d6104fe` |
| 6b · `/soluciones` y sus 7 páginas | Aprobado. Seis escalones con una sola ruta (`/soluciones/[escalon]`), drones y overview; contenido en `src/config/sitio/soluciones.ts` | `4490d6f` |
| 6c · `/metodo`, `/nosotros`, `/desarrollo-a-la-medida` | Aprobado. Contenido en `src/config/sitio/empresa-paginas.ts`; `/desarrollo-a-la-medida` solo texto hasta tener capturas propias | `ab1df69` |
| 7a · Legal | Aprobado. `/tratamiento-de-datos` y `/privacidad` con contenido en `src/config/sitio/legal.ts`; casilla de autorización en `/agenda`; migración `db/migrations/002_autorizacion_y_origen.sql` y la API guarda la autorización | `4112b59` |
| 7b · Instrumentación | Aprobado. Origen de la visita (UTM, página de entrada, referente) en `sessionStorage` y en la reserva; eventos de GA4 (`cta_click`, `scroll_depth`, embudo de `/agenda`); convención en `docs/utm.md` | `b8a68dc` |
| 7c · SEO por página | Aprobado. `sitemap.xml` sale de `PAGINAS` (menos `PAGINAS_SIN_PUBLICAR`); imagen OG y tarjeta de X en todas las páginas; JSON-LD `Organization` con datos legales y `BreadcrumbList` en interiores; títulos con el nombre de la página y el término de búsqueda | `a2eb0c2` |
| 8a · Revisión final (local) | Aprobado (2026-11-12). Hecho: página 404, `staticwebapp.config.json` en `public/`, idioma; auditoría de las 20 páginas; textos legales propios, Consent Mode básico, drones sin pulverización, casilla opcional de comunicaciones comerciales; sin obligación de RNBD (ADR 0007). Hallazgos importantes de la auditoría corregidos (títulos y descripciones SEO, frases sin comillas, escalones 1 y 6 con enlace, `/soluciones`, método de drones, H2 en `/metodo`, migas de 24 px, "Qué esperar" en `/agenda`). Hallazgos menores corregidos (todo el sitio en tú, enlaces con flecha de 24 px, título del home de 54 caracteres). Decisiones de 8a cerradas (avicultura, DJI, `/catalogo`, acento `#f58220`) y guía de lanzamiento en `docs/lanzamiento.md` | `21d229b` a `39705f7` |
| 8b · Lanzamiento | **En curso.** Guía en `docs/lanzamiento.md`; cada acción que publica se autoriza por separado. Hecho: etiqueta `landing-v1` y rama `sitio-web` en GitHub; naranja de texto `#b05508` con botones `#f58220` y letra blanca (ADR 0002, 2026-11-13). **Rediseño (ADR 0008):** fase 1 (home, fuentes, footer oscuro, sin `/metodo`, botón "Contáctanos") y fase 2 (4 páginas de frente en vez de 6 escalones, `/soluciones` y `/sectores` nuevas, sectores con recorrido por áreas, menú con foto, DJI en drones) hechas. Ajuste del 2026-11-14: salen `/soluciones`, `/sectores` y `/desarrollo-a-la-medida`, los pies del menú, la banda del método en los frentes y el enlace al método en sectores y drones; 14 páginas. Ajuste del 2026-11-15: sectores sin método; "Soluciones" pasa a "Servicios" en menú, footer y home; frentes con "Qué incluye" (3B); frentes y drones sin "Otros frentes". Revisión local del 2026-12-12 (sin commit): mayúscula inicial en el calendario de `/agenda`; avicultura con foto de galpón; floricultura pasa a agricultura protegida (`/sectores/agricultura-protegida`) con collage; "Lo que solemos oír" de los sectores con el diseño de "Dónde estás" (idea a la izquierda, puntos a la derecha); energía reescrita y con foto nueva; franja de tecnologías solo con nombres, sin logos. 2026-12-13: cada frente con una composición propia en el hero, como la de drones (`public/solutions/*_composicion.webp`) y drones con la estructura de los frentes (Dónde estás y Qué incluye; sin "Cómo trabajamos"); agroindustria con foto propia (cacao), distinta de la de drones; desarrollo propio dicho en una quinta pregunta de cada frente y en la bajada de "Servicios" del home; titulares de los frentes más cortos y bajadas para quien decide; recorrido de scroll por las 14 páginas: columnas de "Dónde estás" que aparecen juntas (`RevealGrupo`), encabezado fijo en escritorio, enlaces de etapa de 32 px en móvil; cierre del home sin foto ni numerales. Objetivos de las páginas y audiencia en `docs/objetivos-paginas.md` (ADR 0009); franja sin ESP32, Arduino ni Raspberry Pi. Revisión del texto de las 14 páginas contra los objetivos: agroindustria, avicultura (automatización; engorde y postura) y agricultura protegida reescritas por partes; energía sin cambios; automatización en Seguimiento y control; títulos para Google con lo que se busca en Colombia. 2026-12-26: energía con "Lo que solemos oír" en la voz de quien decide (`f17bd13`); página de salud (`/sectores/salud`) para consultorios médicos y odontológicos, clínicas pequeñas e IPS, quinto sector del menú, con collage (odontólogo, médica y reloj inteligente; fotos de Unsplash); 15 páginas. Agroindustria nombra café, cacao, palma y frutas de exportación (aguacate, banano, mango); la experiencia, solo cacao y aguacate. Revisión local de lanzamiento (`docs/lanzamiento.md` §1.3) hecha; títulos y descripciones que Google no corta. Drones nombra DJI sin modelos (ADR 0008, por la reserva del ADR 0009). Avicultura con collage de engorde y postura en el hero (pollitos, gallinas en la tolva y huevos; fotos de Unsplash) y pollitos en el menú. Decisiones de la dirección cerradas: sexta pregunta "¿Cuánto cuesta y cómo empezamos?" en los cuatro frentes y drones, sin cifras ni piloto con nombre (ADR 0009); sin páginas web corporativas por ahora (ADR 0008); la web conserva su paleta (ADR 0002). La aprobación del sitio la da el usuario; el equipo revisa ya publicado. 2026-12-27: el usuario aprueba el resto del sitio; el hero de los cuatro servicios y de drones pasa de composición de fotos a una ilustración animada propia, sin texto ni cifras (SVG con CSS, `src/components/ilustraciones/`, ADR 0003 y 0008); salen `public/solutions/*_composicion.webp`; foto nueva de Gestión y mejora en el menú (equipo revisando resultados, pantalla suavizada) (`87451c5`). Servicios del home en carrusel 3D (`Carrusel3D`, `GridDeTarjetas disposicion="carrusel"`, tarjeta `lateral` con `IconoAnimado`), tarjetas con el titular "de X a Y" de cada servicio y enlace a su página, bajada nueva ("¿Dónde se te complica más la gestión?…"); el home mide 3.864 px a 1440 y tiene 461 palabras en `<main>` (`977c258`). **Lanzamiento:** `sitio-web` en GitHub; migración `002` ejecutada en la base y API nueva publicada en `func-latcon-booking-prd` (2026-12-27), probada con una reserva desde el `/agenda` nuevo (marcada como prueba); el sitio sale en español, sin selector de idioma (ADR 0004); procedimiento de retiro de comunicaciones comerciales en `docs/produccion.md`. **Sitio publicado el 2026-12-27** en latconservices.com (PR #1, merge `8b5f88a`; corrección de `staticwebapp.config.json` en `e8363c3`); comprobado en producción con reservas de prueba, GA4 en tiempo real y caché de Cloudflare purgada; Search Console con el sitemap (15 páginas) e indexación pedida; GA4 con 14 meses de conservación y 5 dimensiones personalizadas. Después del lanzamiento: footer y JSON-LD sin datos legales ni de contacto (decisión del usuario; siguen en la política de tratamiento), publicado con el PR #3 (`709ad8c`). Pendiente para el 2026-12-28: estrella de `generate_lead` en GA4 y ver la imagen OG al compartir un enlace. 2026-12-28: heroes de los cinco sectores generados con IA (Google Flow) con capa de visión propia, etiquetas en inglés y sin cifras (ADR 0008): energía, avicultura y agricultura protegida en collage, agroindustria en una imagen y salud en collage con pantallas diseñadas por LATCON; menú con imágenes generadas con IA en avicultura (el galpón de engorde, sin la capa), agroindustria (cacao con la cosecha en canasta, sin personas) y salud (el odontólogo del hero con su pantalla, sin la capa); imagen OG nueva (`public/og-image-2.jpg`: titular y bajada del home sobre fondo oscuro, con el logo), comprobada con los lectores de WhatsApp, Facebook, LinkedIn y X | `8b5f88a` |

**Decisiones abiertas**

| Decisión | Dónde | Se cierra en |
|---|---|---|
| Volver obligatoria la autorización en la API cuando salga el formulario sin casilla | ADR 0006 | Después del lanzamiento |
| En GA4: marcar `generate_lead` como evento clave (retención y dimensiones ya hechas) | docs/utm.md | 2026-12-28, cuando GA4 liste el evento |

**Decidido el 2026-12-26 (dirección):** quien aprueba el sitio y las decisiones de la dirección es el usuario; el resto del equipo da sus recomendaciones con el sitio ya publicado. Costo sin cifras en una sexta pregunta de cada servicio y sin piloto con nombre: la primera etapa con alcance, entregables y valor definidos cumple ese papel, y lo gratis es el diagnóstico. Páginas web corporativas fuera hasta después del lanzamiento, cuando este sitio sirva de caso propio. La web conserva su paleta; si se unifica, se ajustan las propuestas.

**Decidido en la revisión local del 2026-12-12 (dirección):** LATCON automatiza riego y ventilación bajo cubierta; los agentes de IA trabajan en WhatsApp (el equipo reporta y consulta, el agente registra); "¿Tengo que cambiar los sistemas que ya uso?" se responde "No", con la salvedad de reemplazar solo lo que el diagnóstico muestre que frena la operación; salen Microsoft Azure, Microsoft Fabric y LoRaWAN de la franja de tecnologías y las demás quedan solo con el nombre, sin logos de marca (exigen autorización); plagas y enfermedades de agricultura protegida verificadas en fuentes especializadas; energía deja de girar sobre un caso y cubre información, producción, mantenimiento y modelos descriptivos, predictivos y prescriptivos, con foto de un campo rodeado de naturaleza (sin logos) y un tono que respeta la formación del sector (el problema es de sistemas y de tiempo, no de las personas).

**Decidido en el paso 8a (2026-11-11):** avicultura se publica como sector, con su entrada por la captura de datos (sensores IoT); `/soluciones/drones` no nombra a DJI ni a sus modelos (revertido en el ADR 0008: se nombra la marca, sin modelos); `/catalogo` se elimina (ADR 0003); el acento vuelve a `#f58220` (ADR 0002).

**Decidido en el paso 6:** escalón 6 en `/soluciones/agentes-ia` (la escalera salió en el ADR 0008); `/recursos` queda fuera del sitio hasta definir su cadencia; `/lp/drones` se aplaza hasta tener video.

**Conocido y aceptado:** no quedan enlaces internos rotos. Pendiente de material, no de código: capturas propias (sectores), fotos de drones y las etiquetas de `/nosotros` (hoy fuera). El error de lint en `src/app/global-error.tsx` ya estaba en `landing-v1`. `check:tokens -- --strict` pasa (0) y la paleta de Tailwind está desactivada: mantenerlo así. El home mide 3.864 px a 1440 (medido el 2026-12-27) (landing: 5.879; límite: 6.130) y tiene 461 palabras en `<main>` (landing y límite: 992).

## Comandos

```bash
npm run dev            # Servidor de desarrollo (http://localhost:3000)
npm run build          # Export estático a out/
npm run build:api      # Compila Azure Functions (api/dist/)
npm run lint           # ESLint
npm run check:tokens   # Valores fuera de tokens (-- --strict para fallar)
npm run preview:out    # Sirve out/ en http://localhost:3000
```

No hay suite de pruebas. La verificación visual contra `landing-v1` (capturas, comparación píxel a píxel y pruebas del chasis) está en [scripts/verificacion/](scripts/verificacion/README.md).

## Arquitectura

- Next.js 15 (App Router) con `output: "export"`, React 19, TypeScript, Tailwind CSS 4 y Framer Motion. Alias `@/*` → `src/*`.
- Hosting: Azure Static Web Apps. `/agenda` llama a Azure Functions (`api/`) con SQL y correo ACS. Ver [docs/azure-swa.md](docs/azure-swa.md).
- Tokens: `src/app/globals.css`. Primitivos en `:root` (`--c-*`), semánticos y escalas en `@theme`. Tailwind 4 no tiene `tailwind.config`. Toda escala nueva en `@theme` se registra también en `src/lib/cn.ts` (tailwind-merge).
- Chasis: toda página se envuelve en `LayoutPagina` (`src/components/layout/`) y exporta sus metadatos con `metadatosPagina()` (`src/lib/metadatos.ts`). Una página nueva se registra en `PAGINAS` de `mapa.ts` y así entra sola al breadcrumb, a su JSON-LD y a `sitemap.xml`. El título de metadatos empieza por el nombre de la página y sigue con lo que se busca ("Anticipar: modelos predictivos y visión artificial"). Rutas, menú, footer y breadcrumb salen de `src/config/sitio/mapa.ts`; datos legales de `src/config/sitio/empresa.ts`.
- Contenido: `src/config/sitio/` (el home en `inicio.ts`, solo español). `src/config/landing/{es,en,pt,fr}.ts` guarda la landing anterior y sus traducciones; hoy la leen el layout (título y descripción por defecto) y el aviso de cookies, y queda como referencia para la traducción. Cada página importa su contenido y se lo pasa a las secciones como props. El idioma está fijo en español durante la construcción (`IDIOMA_FIJO` en `LocaleProvider`, ADR 0004); no hay rutas por idioma.
- Componentes (ADR 0003): primitivas en `src/components/ui/`, piezas en `src/components/piezas/`, secciones en `src/components/sections/`, ilustraciones animadas del hero de los servicios en `src/components/ilustraciones/` (por nombre, como `Icono`), además de `layout`, `motion` y `analytics`. Ninguna sección conoce su contenido. Antes de crear un componente, revisar `src/components/sections/` y cómo lo usan las páginas (`grep -rn "<Seccion" src/app`).
- Secciones: `variante="compact"` en el home y `"full"` en interiores. Con la lista vacía no se renderizan. Son componentes de servidor; solo `NavAnclas`, `Reveal`, `PasoGiratorio` y `Carrusel3D` corren en el cliente. `GridDeTarjetas` tiene `disposicion="carrusel"` (home).
- Movimiento: `src/components/motion/Reveal.tsx` (aparición al hacer scroll).

## Despliegue

- Publicar el front solo con push a `main` (GitHub Actions). Push a `sitio-web` no publica nada.
- Desde el lanzamiento (2026-12-27): trabajar en `sitio-web`, revisar en local con `npm run build` y `npm run preview:out`, y publicar cada cambio aprobado con un pull request `sitio-web` → `main`. Fusionar solo con la copia de prueba del pull request en verde: es lo único que valida `staticwebapp.config.json` contra Azure (ADR 0005, modificación 2026-12-27).
- No ejecutar `swa deploy` ni `publish-swa` con un `out/` de otra rama.
- Publicar la API con `scripts/deploy/publish-functions.ps1` después de cambios en `api/`.
- La configuración de Azure (404, cabeceras) está en `public/staticwebapp.config.json`: el despliegue sube solo `out/`, así que un archivo en la raíz del repo no llega. Sin `navigationFallback`: el sitio es multipágina y un fallback convertiría cada 404 en el home con estado 200.

## Marca

- Logo: `public/logo/logo_latcon.svg` (web y correos ACS). En la navbar, `h-[46px]` dentro de una barra `h-[48px]`. No reintroducir `logo_1_primary_horizontal*`.
- Tipografía: Instrument Sans; Libre Baskerville en cursiva solo para una palabra de un título (`TextoRico`). Cargadas con `next/font` en `layout.tsx` (ADR 0002, 2026-11-13).
- El naranja del logo (`--c-orange-logo`) no se usa en la interfaz. El naranja de interfaz tiene dos tokens (ADR 0002, 2026-11-13): `--color-accent` (`#f58220`, el corporativo de `landing-v1`) para fondo de botones, bordes y foco, con letra blanca (no cumple AA, aceptado); `--color-accent-text` (`#b05508`, cumple AA) para todo texto naranja sobre fondo claro, sin opacidad. No usar `text-accent`. `#c2410c` se probó y se revirtió porque se lee rojo.
- No usar WhatsApp como CTA. El único CTA lleva a `/agenda` y dice "Contáctanos" (`CTA_PRINCIPAL`, ADR 0008).
