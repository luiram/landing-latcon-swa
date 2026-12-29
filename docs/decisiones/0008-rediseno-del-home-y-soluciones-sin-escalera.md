# 0008 · Rediseño del home y soluciones sin escalera

Fecha: 2026-11-13
Estado: aceptada (paso 8b). Fase 1 (home) y fase 2 (resto del sitio) aplicadas.

## Contexto
Con el sitio aprobado en el paso 8a, la dirección revisó el home contra diez sitios de referencia (Tryolabs, Mutt Data, Xmartlabs, Datatonic, phData, Wizeline, Arionkoder, Tulip, Samsara y Agrosmart). Conclusión: el home estaba ordenado y era corto, pero se veía plano. Tenía la fuente del sistema, un titular de 15 palabras, tres imágenes y cuatro secciones blancas seguidas. Además, la escalera de seis escalones se percibía complicada.

Las opciones se compararon en una página de maquetas: cinco tipografías, tres distribuciones de fondos, tres heroes y dos formas de explicar qué pasa después del contacto.

## Decisión
**Fase 1 · home**
- **Tipografía:** Instrument Sans y, para una palabra del titular, Libre Baskerville en cursiva (estilo Datatonic, opción 1D). Ver la modificación del ADR 0002.
- **Titular:** "Inteligenc*IA* al servicio de la Gestión", con "IA" en naranja y la palabra en cursiva. "Gestión" va con mayúscula por decisión de la dirección. Bajada: "Gestión, tecnología e inteligencia para fortalecer la operación y los resultados."
- **Botones:** "Método de trabajo" (lleva a `/#metodo`) y "Contáctanos". "Contáctanos" reemplaza a "Agenda tu diagnóstico gratuito" en todo el sitio y sigue llevando a `/agenda`, el único destino de contacto. Sale la nota "30 minutos · Sin compromiso · Te decimos con honestidad…" de todos los botones.
- **Hero (7A):** secuencia de cuatro imágenes con corte, zoom y desenfoque de movimiento, 3 s cada una. Abajo, una franja con los cuatro frentes que se encienden al ritmo de las imágenes. Es animación CSS, no video. Con "reducir movimiento" queda fija la primera imagen.
- **Salen** "Dónde ya trabajamos", "Para quién" y la escalera.
- **Franja de tecnologías** *(hoy solo AWS, Python, Android, iOS y DJI, con el nombre y sin logos: salieron Microsoft y LoRaWAN el 2026-12-12 y el hardware el 2026-12-13, ADR 0009)*: Microsoft Azure, Microsoft Fabric, AWS, Python, DJI, ESP32, LoRaWAN, Raspberry Pi, Arduino, Android e iOS, en una caja con borde y en carrusel continuo hacia la izquierda, como Wizeline. Se detiene al pasar el cursor y queda quieta con "reducir movimiento". El rótulo "Tecnologías con las que trabajamos" se mantiene para que los logos no se lean como clientes. Los logos vienen de Simple Icons (CC0). Microsoft y LoRaWAN van con su nombre y un ícono genérico, porque usar sus logos exige licencia de socio.
- **Soluciones:** cuatro frentes con tres viñetas cada uno, con el texto de la dirección: Información y visibilidad, Seguimiento y control, Analítica e inteligencia, Gestión y mejora.
- **Método:** las cuatro etapas, con texto y resultado, pasan al home. Se elimina `/metodo`. Sus dos bloques ("Por qué no cotizamos antes de entender" y "El método es nuestro. La escalera es suya") salen del sitio.
- **Fondos (4A, estilo Datatonic):** hero oscuro, tecnologías en blanco, soluciones en degradado de blanco a tinte naranja, una pausa de imagen desenfocada ("Primero *entendemos*, luego construimos"), método sobre tinte naranja, cierre como tarjeta en degradado naranja oscuro con foto, y footer oscuro en todo el sitio. *(2026-12-13: el cierre queda como tarjeta oscura sin foto ni numerales: titular, texto y botón a la izquierda; a la derecha los tres pasos en lista con ícono.)*
- **Cierre (8A):** "¿Hablamos de tu operación?" con tres pasos: Conversamos 30 minutos · Identificamos oportunidades de mejora · Te llevas una recomendación concreta.
- **Menú:** Sectores · Soluciones · Nosotros. En el footer, "Método de trabajo" lleva a `/#metodo`.
- **DJI:** se nombra, en la franja y en `/soluciones/drones`. Revierte la decisión del paso 8a (ADR 0007).

**Ajustes del 2026-11-13 (segunda ronda)**
- **Íconos:** cada frente lleva un ícono de línea (tablero, verificación, tendencia, objetivo). Los pilares del hero llevan a su frente (`#seguimiento-y-control`). Sale el enlace "Ver todas las soluciones".
- **Método:** cada tarjeta muestra al frente el título y el texto. Al hacer clic gira y muestra el resultado en el reverso oscuro (`PasoGiratorio`); vuelve al frente cuando el cursor sale de la tarjeta, cuando pierde el foco o con otro clic en pantallas táctiles. No lleva enlaces de "Ver el resultado" ni "Volver". Es un botón: se usa con teclado y lo lee un lector de pantalla. Con "reducir movimiento" cambia de cara sin girar.
- **Cierre:** la tarjeta pasa de degradado naranja a fondo oscuro, por decisión de la dirección. Salen `--c-orange-900` y los tokens del degradado.
- **Menú:** es transparente con letra blanca mientras se ve el hero (las páginas lo marcan con `data-header-claro`) y pasa a la barra clara al bajar. Se oculta al desplazarse hacia abajo y reaparece al subir o al recibir el foco del teclado.
- **Descartado:** sectores en el home, sección "Por qué LATCON" y preguntas frecuentes.
- **Pausa del movimiento:** no se agrega botón de pausa. Se acepta que el hero y el carrusel no cumplen WCAG 2.2.2 (pausar lo que se mueve solo por más de 5 s). Sí respetan "reducir movimiento", y el carrusel se detiene con el cursor.

**Fase 2 · resto del sitio (aplicada el 2026-11-13)**
- Las seis páginas de escalón se reemplazan por cuatro, una por frente. Drones sigue aparte. `/soluciones` se rehace con los cuatro frentes.
- Las páginas de sector dejan de hablar de escalones y enlazan al frente que corresponda. Sale `EscaleraContextual`.
- Cambia la regla 8 de `CLAUDE.md` ("de X a Y", "Qué necesitas antes / Qué viene después"), junto con `contenido-sitio.md` y `recomendaciones-sitio.md`.
- Como el sitio nuevo no está publicado, no hace falta redirigir las rutas viejas.

Lo que se eligió con maquetas (referentes: Tryolabs, Xmartlabs, Datatonic):
- **Rutas:** `/soluciones/informacion-y-visibilidad`, `/seguimiento-y-control`, `/analitica-e-inteligencia` y `/gestion-y-mejora`.
- **Página de frente (F2D, modelo Tryolabs):** hero en tarjeta oscura con el nombre del frente como antetítulo y el titular "de X a Y" (F3A) · "Las preguntas que nos hacen" con cuatro respuestas · seis tarjetas con ícono (las tres capacidades del home y tres piezas) · banda oscura hacia el método · "Otros frentes" · cierre. Sin testimonio ni artículos, que Tryolabs sí tiene.
- **`/soluciones` (F6A, modelo Xmartlabs):** cada frente con foto, su titular y sus tres capacidades. Después van drones y "Lo que construimos".
- **Drones (F5A):** conserva su página. Se nombra la marca DJI, sin modelos. "Otros frentes" reemplaza "Antes y después".
- **Sectores (S2, modelo Datatonic):** el recorrido por las áreas de la operación (por ejemplo Campo → Lote y parcela → Certificación → Gerencia). Cada área lleva etiquetas de los frentes que intervienen. Llevan íconos en lugar de fotos, porque solo hay 8 imágenes para 16 áreas. La página del frente no repite los sectores: la solución dice qué hacemos; el sector, cómo se ve en su operación.
- **`/sectores` (F9A):** tarjetas con foto, la línea del sector y su recorrido.
- **Menú (M1):** dos desplegables separados, Sectores y Soluciones. Cada uno muestra una lista con ícono y una línea, y la foto del elemento que tiene el cursor. El pie de Sectores lleva a Soluciones.
- **Contenido:** sale del texto aprobado de los seis escalones y los cuatro sectores, reordenado. Lo nuevo (títulos de "Otros frentes", nombres de las áreas, textos de Google) lo aprobó la dirección el 2026-11-13. "Ya ve lo que pasa" pasó a tú.
- **Pendientes de la dirección:**
  - "¿Tengo que cambiar los sistemas que ya uso?" queda solo con el texto aprobado ("Integramos ERP, apps…"), sin "No necesariamente".
  - Confirmar cómo funcionan los agentes de IA en WhatsApp, por el texto de la tarjeta.
  - ~~Los modelos de DJI que se operan.~~ *Cerrado el 2026-12-26:* se nombra la marca, sin modelos, por la regla de reserva del ADR 0009 (proveedores y modelos de hardware); los modelos van en la propuesta comercial. La dirección confirma que "Trabajamos con equipos DJI" es cierto. Los Agras son de aspersión y siguen fuera (ADR 0007).

## Componentes
Las piezas nuevas no conocen su contenido (regla 4):
- Fase 2:
  - Secciones sin variantes: `PreguntasRespuestas`, `BandaPanel`, `ListaEnlaces`, `Recorrido` y `TarjetasConDetalle`.
  - `Hero` full admite `tarjeta` e `icono`. `Icono` reúne los íconos que el contenido pide por nombre, y `EnlaceNav` admite `descripcion`, `icono` e `imagen` para los desplegables.
  - Sale `EscaleraContextual`. Token nuevo: `--radius-panel`.
- `FranjaLogos` y `BandaImagen` son secciones sin variantes, igual que las excepciones del ADR 0003.
- `TextoRico` es una primitiva que pinta fragmentos en cursiva o en naranja dentro de un título.
- Cambios a secciones y piezas existentes:
  - `Hero` compact: la secuencia y los pilares.
  - `BandaCTA`: `pasos` e `imagen` (con imagen se vuelve tarjeta en degradado).
  - `Seccion`: fondos `acento` y `degradado`.
  - `Tarjeta`: `lista`.
  - `GridDeTarjetas`: `enlace`.
  - `Timeline`: `fondo`.
  - `Boton`: variante `claro`.
  - `Titulo`: rol `display-xl` (60 px).

## Consecuencias
- El home mide 4.009 px a 1440 y tiene 378 palabras en `<main>`, dentro de la regla 2.
- Las páginas interiores conservan el cierre anterior (`CIERRE_INTERIOR` en `inicio.ts`) hasta la fase 2.
- El sitio deja de tener 20 páginas: 19 en la fase 1 y 17 tras la fase 2 (6 escalones pasan a 4 frentes).

## Ajuste del 2026-11-14 (dirección)
Se quita lo que se leía como relleno; el sitio queda en 14 páginas:
- Salen `/desarrollo-a-la-medida` ("Lo que construimos"), `/soluciones` y `/sectores`, con sus enlaces en el menú, el footer y "Otros frentes". Se llega a cada sector y a cada frente desde el menú. Las migas van Inicio › página.
- Los desplegables quedan sin pie ("Ver todos los sectores", "Ver soluciones", "Ver todas las soluciones", "Lo que construimos").
- Las páginas de frente pierden la banda del método, que repetía el home. Sectores y drones pierden "Ver el método de trabajo →"; el método sigue en el home y en el footer.
- Salen `BandaPanel` y `TarjetasConDetalle`, que no usa ninguna página.

## Ajuste del 2026-11-15 (dirección)
- Las páginas de sector pierden la sección del método; queda solo en el home.
- "Soluciones" pasa a "Servicios" en el menú, el footer y el antetítulo del home. Las rutas siguen en `/soluciones/...` hasta decidir si se cambian.
- En las páginas de frente, "Lo que construimos en este frente" pasa a antetítulo "Qué incluye" con una promesa por frente como título (opción 3B de la maqueta). Se descartaron separar capacidades y tecnologías, otros títulos y la oferta de entrada.
- Las páginas de frente pierden "Otros frentes": terminan en "Qué incluye" y el cierre. Drones también la pierde y termina en "Cómo trabajamos" y el cierre. Sale `ListaEnlaces`, que no queda en uso. Cambia la regla 8 de `CLAUDE.md`.

## Ajuste del 2026-12-12 (revisión local)
- Floricultura pasa a **Agricultura protegida** (`/sectores/agricultura-protegida`): todo cultivo bajo cubierta (flores, hongos, hortalizas, frutos) con el foco en el control del microclima (temperatura, humedad, CO₂, riego y luz). Es el término del sector en Latinoamérica; "ambiente controlado" queda para la bajada y el SEO. No hay redirección desde `/sectores/floricultura` porque el sitio no está publicado.
- El recorrido pasa a Clima → Riego y ventilación → Nave, bloque o estantería → Gerencia. La automatización de ventilación es una promesa nueva: queda como decisión abierta.
- El hero lleva un collage de cinco fotos (rosas, hongos, tomate, sensor, hidroponía) y el menú solo el invernadero de rosas. Ícono `cultivo` en vez de `flores`.
- Agroindustria deja "flores" en su línea ("Cacao y aguacate: ..."), para no cruzarse con el sector nuevo.
- Avicultura cambia su foto por un galpón abierto de engorde.
- "Lo que solemos oír" pasa a tener en los cuatro sectores el diseño de "Dónde estás" de los servicios (`PreguntasRespuestas`, sin modificarlo): la frase como título y la idea general a la izquierda, cuatro puntos de detalle a la derecha. Sale la imagen ilustrativa de energía. Agricultura protegida estrena la sección, con plagas, enfermedades y control de producción ligados al clima.
- Energía, petróleo y gas deja de girar sobre un caso (la falla registrada en tres formatos) y cubre gestión de información, control de producción, mantenimiento de equipos y modelos descriptivos, predictivos y prescriptivos con IA. Foto nueva: vista aérea de un campo con pozos, red eléctrica y subestación (Unsplash, licencia libre). El texto plantea el problema como de sistemas y de tiempo, nunca de capacidad de las personas: es un sector de profesionales muy preparados.
- La franja de tecnologías del home pierde Microsoft Azure, Microsoft Fabric y LoRaWAN, y las demás quedan solo con el nombre, sin logo: usar logos de marca exige autorización o licencia de socio. Se borran los SVG de `public/logos/tecnologias/`. Azure sigue nombrado en los textos legales porque es encargado del tratamiento.
- Se cierran tres decisiones abiertas: "¿Tengo que cambiar los sistemas que ya uso?" se responde "No" con salvedad; los agentes de IA en WhatsApp funcionan como dice la tarjeta; LATCON automatiza riego y ventilación bajo cubierta.

## Modificación (2026-12-26)

- **Páginas web corporativas:** no se ofrecen como servicio por ahora. El sitio se posiciona en operación, datos y automatización, y ofrecer sitios web diluye ese mensaje y compite en precio con agencias. Se revisa después del lanzamiento, con este sitio como caso propio.

## Modificación (2026-12-27)

- **Hero de los servicios:** las composiciones de fotos con paneles de maqueta (2026-12-13) se veían parcheadas y poco claras, y sus paneles mostraban cifras de maqueta (regla 6). Los cuatro frentes y drones llevan ahora una ilustración animada propia, aprobada por el usuario sobre prototipos: Información (datos sueltos que se reúnen y fluyen a un tablero), Seguimiento (un mensaje que se vuelve registros verificados), Analítica (una red de nodos que aprende del histórico y da paso al pronóstico con su banda), Gestión (un objetivo en tres indicadores, uno se desvía y se le asigna responsable) y Drones (vuelo por el lote que revela el mapa y marca la zona). Sin texto ni cifras; el naranja solo en el punto clave, que manda una señal. Cada una lleva una descripción corta para lectores de pantalla. Componentes en el ADR 0003.
- Salen `public/solutions/*_composicion.webp`. La foto del dron (`agroindustria_gestion_campo.webp`) se queda: la usan el hero del home y el menú.
- **Menú de Gestión y mejora:** la foto de una persona agobiada entre papeles sale; entra un equipo que revisa sus resultados en una pantalla y celebra (Unsplash `dz2ApK93Idc`, Fiqih Alfarish, licencia Unsplash), en `public/solutions/gestion_revision_resultados.webp`. La pantalla se suavizó para que no se lean sus textos ni cifras (un tablero ajeno al servicio). `entornos_alta_carga_manual_informacion.webp` se queda: la usa `src/config/content.ts`.
- "Trabajamos con equipos DJI" se queda en la respuesta "¿Solo me venden el equipo?" (decisión del usuario, 2026-12-27).

## Modificación (2026-12-28)

- **Imágenes generadas con IA:** se permiten en los heroes de sector, con estas reglas:
  - se generan solo desde texto, sin subir fotos ajenas como referencia;
  - no llevan texto, cifras, logos ni marcas;
  - no muestran personas reconocibles: van de espaldas, en silueta o sin rostro;
  - no se presentan como un proyecto real de LATCON;
  - si una imagen trae la marca visible del generador, no se recorta ni se borra: se genera otra.
- **La capa de visión computacional** (recuadros, etiquetas y avisos) la hace LATCON aparte, con la letra y el naranja del sitio y sin cifras.
- **Energía, petróleo y gas es el primer sector con esta imagen:** un collage de planta, boca de pozo y sala de control (`contenido-sitio.md`). Los demás sectores pueden seguir el mismo camino.
