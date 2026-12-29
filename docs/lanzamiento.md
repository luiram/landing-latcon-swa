# Lanzamiento del sitio (paso 8b)

Guía para pasar de la landing `landing-v1` al sitio de 15 páginas de la rama `sitio-web` (ADR 0008 y 0009). Cada acción que publica algo se autoriza por separado, en el orden de esta guía. Ninguna se hace "de paso" junto con otra.

Referencias: [produccion.md](produccion.md) (operación diaria), [github-ci.md](github-ci.md), [azure-swa.md](azure-swa.md), [utm.md](utm.md), ADR [0005](decisiones/0005-rama-y-despliegue.md), [0006](decisiones/0006-legal-e-instrumentacion-en-paso-7.md) y [0007](decisiones/0007-legal-propio-contraste-y-drones.md).

## 0 · Antes de empezar

**Decisiones que deben estar cerradas** (tabla "Decisiones abiertas" de `CLAUDE.md`):

- [x] Acento: textos naranjas en `#b05508` y botones en `#f58220` con letra blanca (ADR 0002, 2026-11-13). El correo de la API (`api/src/lib/email.ts`) también cambió y sale en el paso 3.

**Estado local de `sitio-web`:**

- [x] `npm run build` sin errores; `npm run check:tokens -- --strict` en 0; `npm run lint` solo con el error conocido de `global-error.tsx` (2026-12-26).
- [x] `npm run build:api` sin errores (2026-12-26).
- [x] Árbol de trabajo limpio y "Estado actual" de `CLAUDE.md` al día (2026-12-26). Repetir las tres comprobaciones si hay cambios antes de publicar.

**Por qué este orden.** La API nueva escribe columnas que crea la migración `002`, así que falla si la migración no está. El front nuevo envía la autorización y el origen de la visita, que solo la API nueva guarda. La API nueva acepta reservas sin autorización, así que el front publicado hoy sigue funcionando entre los pasos 2 y 3 (ADR 0006).

| Paso | Qué publica | Se puede revertir |
|---|---|---|
| 1 · Respaldo y revisión local | Etiqueta y rama en GitHub | Sí, no toca producción |
| 2 · Migración `002` | 11 columnas nuevas, todas nulas, en `dbo.meeting_requests` | No hace falta: no borra ni cambia datos |
| 3 · API | Function App `func-latcon-booking-prd` | Sí, redesplegando la versión anterior |
| 4 · Front | `latconservices.com` | Sí, revirtiendo el merge en `main` |
| 5 · Después | Search Console, GA4, caché | No aplica |

## 1 · Respaldo y revisión local

`sitio-web` hace las veces de `main` hasta que la dirección apruebe el sitio completo. Nada sale hacia `main` (ni pull request) antes de esa aprobación (ADR 0005, modificación 2026-11-12).

1. ✅ **Subir la etiqueta `landing-v1`** (`git push origin landing-v1`). Es el punto de retorno del front. Hecho el 2026-11-12.
2. ✅ **Subir `sitio-web`** (`git push origin sitio-web`). Hecho el 2026-11-12; se vuelve a subir al cerrar cada cambio.
3. **Revisar en local con el build de producción:** `npm run build` y `npm run preview:out` (http://localhost:3000).
   - [x] Todas las páginas cargan y el menú lleva a todas; `/no-existe` muestra la página 404.
   - [x] Aviso de cookies: Rechazar, Aceptar y "Configurar cookies" en el footer.
   - [x] En móvil (o con el modo de dispositivo del navegador): menú, `/agenda` y una página de solución.
   - [x] `/agenda` carga horarios de la API de producción (`localhost:3000` está en `ALLOWED_ORIGINS`). No se completa una reserva: la API publicada aún no guarda la autorización.

   **Revisión del 2026-12-26** (Playwright, 1440 y 390 px): las 15 páginas responden 200, con un solo H1, sin errores de consola, sin imágenes rotas, sin desborde horizontal en móvil y sin enlaces internos rotos. El menú de escritorio y el móvil llevan a los cinco sectores, salud incluida. `/no-existe` responde 404 con la página propia. Cookies: el aviso aparece, Rechazar lo cierra y no vuelve al recargar, "Configurar cookies" abre las preferencias y guardar con analítica activa queda en `latcon-cookie-consent`. GA4 no carga en local porque el build no tiene `NEXT_PUBLIC_GA_MEASUREMENT_ID`: se prueba en el paso 4. `/agenda` recibe 200 de `/api/slots` de producción y muestra los días disponibles. El home mide 3.967 px a 1440 y tiene 432 palabras en `<main>`.

   La imagen al compartir (OG) solo se puede probar con la URL pública: queda para el paso 4.
4. **Aprobación del sitio completo por la dirección.** Sin ella no se sigue al paso 2. La da el usuario (2026-12-26); el resto del equipo revisa el sitio ya publicado y sus recomendaciones se aplican después como cambios normales.

## 2 · Migración `002` en la base

1. Azure Portal → `sqldb-latcon-booking` → Query editor (o SSMS).
2. Ejecutar `db/migrations/002_autorizacion_y_origen.sql`. Se puede ejecutar más de una vez sin problema.
3. Comprobar que existen las 11 columnas:

   ```sql
   SELECT name FROM sys.columns
   WHERE object_id = OBJECT_ID(N'dbo.meeting_requests')
     AND name IN (N'data_consent_at_utc', N'data_policy_version', N'marketing_consent_at_utc',
                  N'marketing_revoked_at_utc', N'utm_source', N'utm_medium', N'utm_campaign',
                  N'utm_content', N'utm_term', N'landing_path', N'referrer');
   ```

   Deben salir 11 filas.

La API publicada hoy no lee estas columnas, así que la agenda sigue funcionando igual.

✅ **Hecho el 2026-12-27:** migración ejecutada desde el Editor de consultas del portal; la comprobación devuelve las 11 columnas. Para conectarse se agregó al firewall del servidor la IP del equipo de trabajo.

## 3 · API

1. `az login` con la cuenta que tiene acceso a `rg-latcon-prd`.
2. `.\scripts\deploy\publish-functions.ps1 -FunctionAppName func-latcon-booking-prd`
3. **Comprobar**, todavía con el front de `landing-v1`:
   - [x] `GET …/api/slots?locale=es` devuelve JSON con `days`.
   - [x] Una reserva de prueba se guarda. Se hizo desde el `/agenda` nuevo (`localhost:3000`) contra la API de producción, así que prueba juntos el formulario y la API nuevos: `data_consent_at_utc` y `data_policy_version` con valor, `marketing_consent_at_utc` en NULL (sin la casilla opcional).
   - [x] Llegan los dos correos (usuario e interno); el interno dice "No autorizó" en comunicaciones comerciales.
4. ✅ La reserva de prueba quedó marcada: la cita en `cancelled` (el horario vuelve a estar libre) y la solicitud en `prueba`.

✅ **Hecho el 2026-12-27** con `publish-functions.ps1` sobre la misma Function App (sin recursos nuevos). Core Tools está instalado con Node 20 (`nvm`); con Node 24 activo, se antepone su carpeta `bin` al `PATH` antes de correr el script.

**Para volver atrás:** redesplegar la versión anterior de `api/` desde la etiqueta `landing-v1` (`git worktree add ../api-v1 landing-v1` y publicar desde esa carpeta). Las columnas nuevas no estorban a la API anterior.

## 4 · Front

1. Abrir el pull request `sitio-web` → `main` y fusionarlo. GitHub Actions compila y publica `out/`. La copia de prueba que el workflow publica para el PR valida `staticwebapp.config.json`: esperarla en verde antes de fusionar.
2. Esperar el workflow en verde.
3. **Purgar la caché de Cloudflare** (Caching → Configuration → Purge Everything). El sitio pasa por el proxy de Cloudflare y podría servir HTML de la landing.
4. **Comprobar en `https://latconservices.com`:**
   - [x] El home nuevo carga, y también con `www` (redirección 301). `/sectores/salud` carga y está en el menú.
   - [x] `/sitemap.xml` lista las 15 páginas publicadas; `/robots.txt` responde.
   - [x] `/no-existe` responde 404 con la página propia, no con el home.
   - [x] La imagen OG responde 200 y los lectores de WhatsApp, Facebook, LinkedIn y X la ven (2026-12-28). Desde el 2026-12-28 es `/og-image-2.jpg`: titular y bajada del home sobre fondo oscuro, con el logo; `/og-image.jpg` queda sin uso.
   - [x] Cabeceras `X-Content-Type-Options` y `Referrer-Policy` presentes.
   - [x] `/agenda`: los horarios cargan; la API responde con `Access-Control-Allow-Origin: https://latconservices.com`.
   - [x] Reservas de prueba con la casilla de comunicaciones y la URL con UTM: `data_consent_at_utc`, `marketing_consent_at_utc`, `utm_source = prueba`, `utm_campaign = lanzamiento` y `landing_path` con valor. El origen se conserva durante toda la visita, así que una segunda reserva en la misma pestaña repite la UTM.
   - [x] Reserva **sin** la casilla: `marketing_consent_at_utc` en NULL (la del paso 3).
   - [x] El correo interno dice "Autorizó" o "No autorizó".
   - [x] GA4 → Tiempo real: `page_view`, `generate_lead`, `agenda_paso` y `slot_selected` tras aceptar cookies.
5. ✅ Las reservas de prueba quedaron marcadas (`prueba` / `cancelled`) y sus horarios, libres.

✅ **Publicado el 2026-12-27:** PR #1 fusionado (`8b5f88a`). La primera copia de prueba falló porque `globalHeaders` iba agrupado bajo `"/*"` y Azure no lo acepta; se corrigió en `e8363c3`. Caché de Cloudflare purgada.

**Para volver atrás:** revertir el merge en `main` (`git revert -m 1 <merge>`) y dejar que CI publique. La API nueva sirve al front de la landing sin cambios. No usar `swa deploy` ni `publish-swa` (ADR 0005).

## 5 · Después del lanzamiento

- [x] **Search Console** (2026-12-27): sitemap enviado y leído (15 páginas); indexación pedida para el home, los cuatro servicios, drones y los cinco sectores.
- [x] **GA4** ([utm.md](utm.md)) (2026-12-27): conservación de datos de eventos y de usuario en 14 meses; dimensiones personalizadas `pagina`, `ubicacion`, `paso`, `tipo` y `porcentaje` (ámbito evento).
- [ ] **GA4:** marcar `generate_lead` como evento clave (estrella en *Administrar → Eventos*). GA4 tarda hasta 24 horas en listar un evento nuevo.
- [ ] Mirar Application Insights → Fallas durante la primera semana (la alerta `alert-latcon-failed-requests` ya avisa al correo).
- [ ] Actualizar "Estado actual" de `CLAUDE.md` y cerrar el paso 8b.

**Quedan para después del lanzamiento:**

- Volver obligatoria la autorización en la API, cuando ya no quede en circulación el formulario sin casilla (ADR 0006).
- Traducción a EN, PT y FR (ADR 0004). El sitio sale en español y sin selector de idioma (decisión confirmada por el usuario el 2026-12-27); el selector vuelve cuando las 15 páginas estén traducidas.
- Pasar la API de Node 22 a Node 24 (`WEBSITE_NODE_DEFAULT_VERSION`) antes del 30-04-2027, cuando Azure deja de dar soporte a Node 22; volver a publicar y probar una reserva.
- Revisar la advertencia "problemas de escalabilidad horizontal" de la Function App (apareció al publicar el 2026-12-27). Con el tráfico de la agenda basta una instancia; no se toca en medio del lanzamiento.
- Quitar del firewall de `sql-latcon-prd-2026` la regla de la IP del equipo de trabajo si ya no se usa el Editor de consultas.
- Material propio: capturas de sectores, fotos de drones.
