# LATCON · Contenido del sitio web

**Documento de trabajo** · v2 · Septiembre 2026
Complementa a *LATCON — Recomendaciones: sitio web, CRM y ERP*
Fuente: copy publicado en latconservices.com + propuestas y briefs internos

---

## El principio de redacción de todo el sitio

La escalera metodológica no se explica en ninguna página. **Se hace evidente por cómo está escrito el copy**, con tres reglas que se aplican sin excepción.

### Regla 1 · Toda página de solución se titula "de X a Y"

Es la fórmula de la referencia: su tercera familia no se llama "Escalamiento", se llama *de victorias aisladas a impacto en toda la empresa*. No dice qué es, dice de dónde a dónde lleva. Y "victorias aisladas" presupone que ya se construyó algo, así que el escalón anterior queda implícito sin mencionarlo.

Un titular categórico ("Visibilidad operativa") obliga al lector a ubicarse solo. Un titular de transición lo ubica.

### Regla 2 · Toda página de solución cierra nombrando el escalón siguiente

Dos bloques fijos al final: **qué necesitas antes** y **qué viene después**, cada uno enlazando. Es la escalera hecha de enlaces en vez de dibujo. El visitante nunca queda en un callejón sin salida y siempre entiende que hay un recorrido.

### Regla 3 · Los seis escalones se nombran igual en todo el sitio

| # | Escalón | Familia |
|---|---|---|
| 1 | Definir qué medir | A · Definir y medir |
| 2 | Capturar el dato | B · Capturar y ver |
| 3 | Ver lo que pasa | B · Capturar y ver |
| 4 | Automatizar | C · Automatizar y decidir |
| 5 | Anticipar | C · Automatizar y decidir |
| 6 | Resolver solo | C · Automatizar y decidir |

Mismo nombre en el menú, en el home, en las páginas de sector, en el autodiagnóstico y en los casos. La repetición es lo que instala el modelo mental.

### Trato · Al lector se le habla de tú

Todo el sitio tutea: titulares, cuerpo, CTA, formularios y textos legales. No se mezcla con usted en ninguna página (decidido en el paso 8a, 2026-11-11).

### Componente nuevo: `EscaleraContextual`

Una franja horizontal con los seis escalones, el actual resaltado y los demás enlazables. Aparece en las siete páginas de solución, siempre en el mismo lugar. Es la versión explícita de lo que las reglas 1 y 2 hacen de forma implícita.

Se suma a las siete secciones de §1.4 del documento de recomendaciones. Pasan a ser ocho.

---

## Marcas de origen

- **[ACTUAL]** — ya existe en el sitio, se mueve o se recorta
- **[NUEVO]** — hay que escribirlo, va propuesto
- **[FUENTE]** — sale de un documento interno existente

---

# 0. Tokens de marca

No hay que definirlos: **ya están en el CSS del sitio publicado.** La tarea es extraerlos a un archivo de tokens que consuman las 21 páginas.

| Token | Valor | Estado |
|---|---|---|
| Azul corporativo | `#152033` | Confirmado |
| Verde acento | `#16A34A` | Confirmado |
| Naranja marca | *(leer del CSS o del SVG del logo)* | Extraer |
| Tipografía web | *(leer del CSS)* | Extraer |
| Escala tipográfica y de espaciado | *(derivar de lo que ya está en uso)* | Extraer |

Treinta minutos de trabajo, no una decisión.

---

> **ADR 0008 (2026-11-13):** el home, las soluciones y los sectores se rehicieron sin escalera. El contenido vigente de esas páginas está en `src/config/sitio/inicio.ts`, `soluciones.ts` y `sectores.ts`. Las secciones 1, 3 y 4 de este documento quedan como historia y como fuente del texto aprobado.

> **Imágenes de los servicios (2026-12-13):** cada página de frente lleva en el hero una composición propia, como la de drones, en lugar del ícono: una foto principal con paneles y tres celdas que muestran piezas de "Qué incluye" (información: vista aérea con puntos de datos, tablero, integración de fuentes, sensor y captura sin señal; seguimiento: registro con evidencia, agente en el chat, riego automático y orden de trabajo; analítica: pronóstico con anomalía, visión por computador, alerta anticipada y consulta en lenguaje natural; gestión: indicadores contra meta, objetivo desglosado, indicador por bloque y plan de acción). Fotos de Unsplash (uso comercial, sin logos) y paneles de maqueta, en `public/solutions/*_composicion.webp`, hasta tener material propio. Las cifras de los paneles son ilustrativas.
>
> **Modificación (2026-12-27):** las composiciones se reemplazan por una ilustración animada en cada frente y en drones, sin fotos, texto ni cifras (ADR 0008 y ADR 0003). Salen los archivos `public/solutions/*_composicion.webp`.

> **Desarrollo propio (2026-12-13, aprobado):** las cuatro páginas de servicio suman en "Dónde estás" la pregunta *¿Ustedes desarrollan el software o solo lo recomiendan?*, con una respuesta por servicio que nombra lo que se construye (apps móviles, plataformas web, tableros, integraciones, modelos o agentes) y cierra con "Lo que construimos se te transfiere, sin dependencia del proveedor". La bajada de "Servicios" en el home pasa a: "Cada uno resuelve una parte de la gestión, y las apps, plataformas web y tableros los desarrollamos nosotros. Empezamos por el que más pesa hoy en tu operación." Las páginas web corporativas o comerciales no se ofrecen hasta que la dirección decida si son un servicio.

> **Servicios en carrusel (2026-12-27, aprobado):** la bajada pasa a "¿Dónde se te complica más la gestión? Empieza por ese frente. Las apps, plataformas web y tableros que necesite los desarrollamos nosotros." Cada tarjeta lleva el nombre del servicio como antetítulo, su titular "de X a Y" (el mismo de su página) como título, los tres puntos de siempre y el enlace "Conoce el servicio →" a su página.

> **Titulares de los servicios (2026-12-13):** más cortos y elegantes, siempre "de X a Y": Información · *Del dato disperso a la decisión oportuna* · Seguimiento · *De la palabra a la evidencia* · Analítica · *Del informe de ayer a la alerta de mañana* · Gestión · *Del plan en el papel al plan en marcha* · Drones · *Del recorrido a pie a la vista completa del lote*. Las bajadas se reescriben para quien decide y lo que gana: decidir con datos completos y actuales (información), control sin perseguir reportes (seguimiento), decidir antes de que el problema cueste (analítica), ver a tiempo dónde se desvía el resultado y quién actúa (gestión) y concentrar recursos donde rinden (drones). El texto vigente está en `src/config/sitio/soluciones.ts`. Agroindustria deja de compartir la foto del dron con drones: en el menú y en su página lleva un productor de cacao con su cosecha (`public/verticals/agroindustria_cosecha_cacao.webp`, Unsplash); la del dron queda para drones y el carrusel del home. El carrusel del home y las fotos del menú no cambian. (2026-12-28: la página y el menú de agroindustria ya usan imágenes generadas con IA; ver `/sectores/agroindustria`.)

# 1. Home

> **Objetivos vigentes (2026-12-13):** el objetivo de cada sección, a quién le habla y los detonantes por sector están en [objetivos-paginas.md](objetivos-paginas.md) (ADR 0009). Lo de aquí sobre objetivos queda como historia.

> **Rehecho en el ADR 0008 (2026-11-13).** El contenido vigente del home está en `src/config/sitio/inicio.ts`: titular "InteligencIA al servicio de la Gestión", franja de tecnologías, cuatro frentes de soluciones, las cuatro etapas del método y un cierre con tres pasos. Salen "Dónde ya trabajamos", "Para quién" y la escalera. Lo que sigue en esta sección queda como historia.

Seis bloques cortos, cinco con salida a una sección.

## #hero — [ACTUAL, se conserva]

**Antetítulo:** Datos · Automatización · IA · Anticipación

**Titular:** ¿Tu empresa ya tiene los datos pero todavía no puede usarlos para decidir a tiempo?

**Bajada:** Integramos tus datos, automatizamos tus procesos y construimos sistemas de IA que le dan a tu equipo señales claras para actuar — antes de que el problema sea visible.

**CTA:** Agenda tu diagnóstico gratuito
**Micro-copy:** 30 minutos · Sin compromiso · Te decimos con honestidad si somos el equipo indicado para tu caso
**CTA secundario [NUEVO]:** Averigua en qué escalón está tu operación →

> El titular actual ya es un "de → a" encubierto: tener los datos contra poder decidir. Funciona. El único cambio es el CTA secundario: hoy manda a otra sección del mismo scroll; debe mandar al autodiagnóstico.

## #donde-trabajamos — [NUEVO] · inmediatamente después del hero

**Titular:** Dónde ya trabajamos
**Bajada:** Operaciones industriales y agroindustriales, en campo y con conectividad intermitente. No llegamos a aprender tu sector con tu presupuesto.

Cuatro tarjetas, una por sector, cada una con una línea de contexto y enlace a su página:

| Sector | Línea |
|---|---|
| Energía, petróleo y gas | Información integrada y analítica para decidir a tiempo |
| Agroindustria | Cacao y aguacate: captura en campo, trazabilidad y automatización de riego |
| Avicultura | Indicadores de lote capturados donde ocurren |
| Agricultura protegida | Clima, riego y producción bajo cubierta, medidos y controlados |

**Sin cifras y sin nombres.** Es el equivalente de la banda de logos de la referencia, adaptado a lo que LATCON puede publicar hoy (§2). Comunica alcance y familiaridad con el sector, que es lo que el visitante necesita en los primeros diez segundos, y **no depende de ninguna autorización ni de ningún dato pendiente**.

> Cuando existan casos cerrados y publicables, esta franja se enriquece con una cifra por sector. El componente es el mismo; solo cambia el contenido.

## #para-quien — [ACTUAL, recortado]

**Titular:** Trabajamos con empresas donde los datos, los sistemas y los equipos no están conectados

Los cuatro dolores se conservan con título y frase del cliente. La descripción larga se va a la página de sector.

| Título | Frase que se conserva | Escalón que sugiere | Enlaza a |
|---|---|---|---|
| Datos sin análisis | «Tenemos los datos pero no podemos usarlos.» | 3 · Ver | `/sectores/energia-petroleo-gas` |
| Áreas que operan en silos | «Cada área trabaja con números distintos y nadie sabe cuál es el real.» | 1 · Definir | `/sectores/agroindustria` |
| Operación distribuida o en campo | «Coordinamos todo por WhatsApp y nadie sabe quién hizo qué.» | 2 · Capturar | `/sectores/agroindustria` |
| Tecnología sin integración | «Tenemos varios sistemas pero ninguno le habla al otro.» | 4 · Automatizar | `/sectores` |

> El escalón no se imprime en la tarjeta. Determina a dónde enlaza y qué se le muestra después. El visitante se autoclasifica sin darse cuenta — que es exactamente el punto.

## #soluciones — [NUEVO, reemplaza el bloque actual]

**Titular:** Casi nadie necesita todo. Casi todos necesitan lo siguiente.

**Bajada:** Seis etapas en orden. La mayoría entra por la que le duele hoy, y avanza desde ahí. Nadie salta escalones: sin dato capturado no hay tablero, y sin tablero no hay predicción que sirva.

| Familia | Titular de transición | Escalones |
|---|---|---|
| **Definir y medir** | De la estrategia en el papel al indicador que alguien mira el lunes | 1 |
| **Capturar y ver** | Del cuaderno en el campo al tablero que se actualiza solo | 2 · 3 |
| **Automatizar y decidir** | De reaccionar cuando ya pasó a que no vuelva a pasar | 4 · 5 · 6 |

> Esa bajada hace tres trabajos a la vez: presenta la escalera, justifica su orden, y desactiva de entrada al cliente que llega pidiendo IA sin tener el dato. Es la conversación difícil, resuelta antes de la reunión.

## #metodo — [ACTUAL, recortado a una línea por etapa]

**Titular:** Así trabajamos: primero entendemos, luego construimos
**Bajada:** Cada etapa tiene un entregable concreto. No avanzamos a la siguiente hasta que la anterior genera claridad.

01. Entendemos el contexto · 02. Diseñamos la solución · 03. Construimos por etapas · 04. Implementamos y ajustamos

**Enlace:** Ver el método completo →

> Ojo con no confundirlos en el copy: el **método** es cómo se ejecuta un proyecto (cuatro etapas). La **escalera** es hasta dónde llega la operación del cliente (seis escalones). Uno es de LATCON, el otro es del cliente.

## #cierre — [ACTUAL, se conserva]

**Titular:** Cada semana sin visibilidad tiene un costo. Averigüemos juntos si podemos ayudarte a reducirlo.

**Texto:** Agenda una sesión de diagnóstico de 30 minutos. Revisamos juntos cómo fluye tu operación, identificamos dónde se pierden datos, tiempo o decisiones — y te damos una recomendación concreta, aunque no trabajes con nosotros.

**Micro-copy:** Sin pitch de ventas · Sin compromiso · 30 minutos

## Footer — [NUEVO]

~~LATIN CONSULTING SERVICES SAS · NIT 901.229.904-6 · Responsable de IVA~~
~~Cra 7 Este 7-100, Cajicá, Cundinamarca, Colombia~~
~~+57 318 397 1073 · contacto@latconservices.com~~
Privacidad · Política de tratamiento de datos

> **Sin datos legales ni de contacto (2026-12-27, decisión del usuario):** el footer ya no muestra razón social, NIT, régimen de IVA, dirección, teléfono ni correo, y el JSON-LD `Organization` queda con la marca, el logo y la URL. Esos datos siguen en la política de tratamiento (`/tratamiento-de-datos`), donde los exige la Ley 1581 (Decreto 1377, art. 13). El contacto es "Contáctanos" (`/agenda`).

---

# 2. Casos: qué se puede publicar hoy y qué no

## La situación real, sin adornos

Conviene decirlo con claridad antes de escribir una línea de caso:

| Proyecto | Estado | ¿Publicable como caso? |
|---|---|---|
| SierraCol · eventos eléctricos | Propuesta en negociación, sin firmar | **No.** Todavía no existe |
| IMS Fairtrade | En desarrollo | **No.** No está en operación con cliente |
| Riego de aguacate | Cliente potencial | **No.** Todavía no es proyecto |
| AgriCount | Entregado y en operación | **No.** Confidencialidad impide nombrarlo (§1.7 del doc de recomendaciones) |

**Conclusión:** hoy no hay un solo caso publicable. Escribirlos en pasado sería falso, y en un sector donde el comprador conoce a los demás compradores, eso se paga caro.

Por eso el home lleva la franja de sectores y no una de casos, y por eso las páginas de sector se construyen sobre **capacidad demostrable**, no sobre resultados que todavía no existen.

## Lo que sí se puede afirmar hoy

Sin exagerar nada y sin pedir permiso a nadie:

- En qué sectores se ha trabajado
- Qué se sabe construir, con capturas propias del producto
- Cómo se trabaja, con el método y sus entregables
- Qué problema resuelve cada escalón

Eso es suficiente para un sitio creíble. Lo que no es suficiente es inventar cifras.

## La plantilla, para cuando existan

Cuando el primer proyecto cierre, el caso se escribe así. Se identifica por **industria y escala, nunca por cliente**, de modo que no hace falta autorización para nombrar:

`Industria · Escalón de entrada → Escalón de llegada · Situación · Qué construimos · Lo que cambió`

Declarar los dos escalones hace que la escalera se vea recorrida y no declarada: es la diferencia entre un modelo y una prueba.

**Ejemplo de la forma** (redacción tentativa para cuando el proyecto de eventos eléctricos esté entregado):

> **Energía · Operador de campos petroleros · Escalón 2 → Escalón 5**
> Tres campos registraban sus eventos eléctricos en formatos distintos, y el impacto en producción se cruzaba a mano en un archivo paralelo. Construimos captura en campo sin conexión con un modelo único de clasificación para los tres campos, y sobre eso un tablero de incidencia e impacto. *(Cifra de resultado — pendiente del cierre del proyecto.)*

**Regla de redacción:** cifras de escala del proyecto sí (campos, hectáreas, número de categorías); cifras financieras del cliente no.

**Orden de llegada previsto:** el proyecto de eventos eléctricos es el primero que puede producir un caso, y para entonces las páginas de sector ya estarán publicadas. El caso se agrega, no bloquea.

# 3. Páginas de sector

> **Objetivos vigentes (2026-12-13):** el objetivo de cada sección, a quién le habla y los detonantes por sector están en [objetivos-paginas.md](objetivos-paginas.md) (ADR 0009). Lo de aquí sobre objetivos queda como historia.

**Cambio estructural:** el bloque "lo que resolvemos aquí" deja de ser una lista plana y **se agrupa por los tres escalones de familia**. Así el visitante ve la escalera en su propio vocabulario, en la página donde más gente aterriza desde búsqueda.

## `/sectores` — overview [NUEVO]

**Titular:** Conocemos cómo se opera en tu industria
**Bajada:** No llegamos a aprender tu operación con tu presupuesto. Estos son los sectores donde ya trabajamos y en qué escalón suele empezar cada uno.

Rejilla con los cuatro sectores, cada uno con lo que se hace ahí y en qué escalón suele empezar. Los casos entran cuando existan (§2).

## `/sectores/energia-petroleo-gas` — [AMPLIADO 2026-12-12]

> Antes giraba sobre un caso (la falla registrada en tres formatos). Desde el 2026-12-12 cubre todo el sector: gestión de información, control de producción, mantenimiento de equipos y modelos descriptivos, predictivos y prescriptivos con IA, para decidir con información.

**Titular:** De datos que informan a modelos que anticipan

> **Tono:** el sector lo forman profesionales muy preparados. El problema se plantea como de sistemas y de tiempo, nunca de capacidad de las personas; se evita todo lo que suene a trabajo rudimentario ("reportes que se arman a mano").

**Bajada:** Unimos la información de toda tu operación en una sola fuente confiable, con analítica que explica, predice y recomienda. El resultado: menos interrupciones imprevistas, activos que rinden más y decisiones que llegan antes que el problema.

**Lo que solemos oír:** tenemos los datos, pero la decisión sigue llegando tarde. En energía, petróleo y gas la información abunda: sensores, sistemas de control, reportes de turno, órdenes de trabajo y hojas de cálculo. El reto no es generarla sino integrarla a tiempo: cuando cada fuente vive por separado, ingenieros y analistas dedican a consolidar las horas que podrían dedicar a decidir.

- *Fuentes que no se hablan:* cada área trabaja con su propio sistema, y conciliar sus cifras toma tiempo de personas clave
- *Pérdidas difíciles de atribuir:* saber cuánto se dejó de producir es inmediato; atribuirlo a un evento, un equipo o una zona exige cruzar varias fuentes
- *Del calendario a la condición:* pasar del mantenimiento por calendario al mantenimiento por condición exige datos del equipo integrados y continuos
- *Análisis que compite con la operación:* los modelos que la gerencia necesita compiten por tiempo con la operación del día a día

**Recorrido (cuatro preguntas que tu operación responde a tiempo) [AJUSTADO 2026-12-12]:** las etapas siguen la escala de la analítica (descriptiva, diagnóstica, predictiva, prescriptiva) en vez de nombrar áreas, para que el visitante de cualquier área del sector (producción, mantenimiento, integridad, HSE, transporte, generación o la que sea) se vea en la página. Cada etapa es una pregunta y su título es la ganancia. Etiquetas cortas (13 caracteres o menos) para que quepan en una línea de la tarjeta.

- *Qué pasa · Toda la operación en una sola vista:* sensores, sistemas de control, reportes de turno y registros de campo en una fuente confiable y actualizada, con captura sin señal y evidencia; igual para un pozo, una planta, una red o un ducto
- *Por qué pasó · Cada desviación, con su causa:* cuando la producción, la disponibilidad o el costo se apartan de la meta, el evento, el equipo y la zona aparecen asociados, sin tener que cruzar fuentes
- *Qué pasará · La falla se ve antes de que llegue:* modelos de machine learning que aprenden el comportamiento normal de los activos, detectan anomalías y anticipan fallas, pérdidas o desvíos con tiempo para ajustar el plan antes de que pare el equipo
- *Qué hacer · La mejor decisión, a tiempo:* modelos prescriptivos que comparan escenarios y recomiendan la acción, y agentes de IA que responden en lenguaje natural sobre cualquier área de la operación

**Cierre:** Empezamos por la decisión que necesitas tomar, no por la tecnología. Trabajamos con los equipos técnicos de cada área y partimos de su conocimiento: la tecnología llega cuando ya sabemos qué tiene que resolver.

**Imagen [AJUSTADO 2026-12-28]:** collage de tres paneles generados con IA (Google Flow) a partir de prompts propios, sin subir fotos ajenas como referencia. Los paneles son una planta de producción en los Llanos vista con dron (tanques, tratamiento de agua, estación de bombeo y torre eléctrica), un operario a contraluz en una boca de pozo y una sala de control con pantallas sin texto ni cifras. Encima va una capa de visión computacional hecha por LATCON: recuadros blancos con etiquetas en inglés (*Storage tank*, *Power line*, *Water treatment*, *Pump station*, *Wellhead*) y un aviso naranja, *Early warning*, sobre el mapa de la sala de control. Las etiquetas van en inglés porque imitan la pantalla de un sistema de detección y quedan dibujadas en la imagen, así que sirven para los cuatro idiomas (decisión del usuario). La imagen no lleva logos ni personas reconocibles. En el menú de Sectores se mantiene la vista aérea del campo (Unsplash 3Ww8PTyD8po). La foto anterior (Unsplash R5Ob28wpWzo) queda en `public/verticals/energia_campo_valle.webp`, sin uso, por si se quiere volver a ella.

**Prueba disponible hoy:** capturas propias del formulario de captura y del tablero, sin cliente identificable.
**Espacio de caso:** reservado, se llena cuando el proyecto cierre (§2).

## `/sectores/agroindustria` — [NUEVO]

**Titular:** Del dato que nace en el cuaderno al que llega a tiempo para decidir

**Bajada:** Cuadernos, WhatsApp y planillas que alguien digita en la noche. Para cuando la información llega a una decisión, la ventana para actuar ya se cerró — y en agro esa ventana dura días, no meses.

**El dolor, desarrollado [ACTUAL]:** Equipos en campo, múltiples sedes o procesos entre áreas que se coordinan por WhatsApp y correo. Sin trazabilidad centralizada, es difícil saber qué pasó, quién lo hizo y cuándo — hasta que el error ya tiene consecuencias.

**Lo que solemos oír (puntos):** El cuaderno que se digita en la noche · Sin señal, sin registro · Labor y evidencia separadas · La ventana se cierra.

**Dónde suele empezar este sector:** escalón 2, y a veces en el 1, cuando ni siquiera está definido qué vale la pena registrar.

**Lo que hacemos aquí, por etapa:**

*Definir y medir*
- Qué registrar en campo y con qué criterio, antes de comprar un solo sensor
- Indicadores por unidad real de la operación: lote, parcela, productor

*Capturar y ver*
- Captura en campo que funciona sin señal y sincroniza al recuperar conexión
- Parcelas y productores georreferenciados, con evidencia asociada
- Sensores y actuadores en cultivo: riego, condiciones, alertas
- Drones para monitoreo multiespectral, mapeo y levantamiento
- Trazabilidad para certificación y cumplimiento

*Automatizar y decidir*
- Riego y labores que se ejecutan solos según condición medida
- Conteo y detección por visión por computador
- Anticipación de rendimiento y de riesgo por zona

**Recorrido (del campo a la gerencia, a tiempo para actuar) [AJUSTADO 2026-12-12]:** cada tarjeta lleva la ganancia como título y una etiqueta corta.

- *Campo · Registras todo, aun sin señal:* captura en el sitio que sincroniza al volver la conexión, sensores en cultivo y riego que se activa según la condición medida
- *Parcela · Ves el lote entero sin recorrerlo:* drones multiespectrales, parcelas georreferenciadas y conteo de frutos por visión por computador
- *Certificación · La evidencia lista para cada auditoría:* cada labor con su responsable, su fecha y su evidencia
- *Gerencia · Decides por lote, no por promedio:* indicadores por lote, parcela y productor, con anticipación de rendimiento y de riesgo por zona

**Por qué nos entienden en este sector:** el equipo viene de trabajar con productores de cacao, aguacate y flores. Sabemos que la conectividad falla, que el operario tiene las manos ocupadas y que una app que exige señal no se usa.

**Imagen [AJUSTADO 2026-12-28]:** imagen generada con IA (Google Flow) desde texto, con las reglas del ADR 0008 (modificación del 2026-12-28). Muestra una finca de cacao con hileras bien espaciadas bajo árboles de sombra: un dron proyecta un mapa de vigor sobre el cultivo, y cuatro círculos de acercamiento muestran una hoja enferma, el mapa del lote, las mazorcas pegadas al tronco y el suelo con hojarasca. A un lado, un productor de espaldas revisa mapas y tendencias en una tableta. La capa de datos viene en la propia imagen, así que no lleva etiquetas propias (decisión del usuario). Sin texto, cifras ni logos. El dron se parece en la forma a un modelo comercial, aunque no lleva marca; si se regenera, se pide un dron agrícola de diseño genérico. En el menú va otra imagen generada con IA (2026-12-28): un árbol de cacao con las mazorcas en el tronco y, al pie, una canasta con la cosecha y una mazorca abierta, sin personas ni dron (`public/verticals/agroindustria_cacao_canasta.webp`). Se descartaron un productor de espaldas, porque no se entendía qué hacía, y unas manos con tijeras, porque la herramienta se llevaba la atención (decisión del usuario). La foto anterior (`agroindustria_cosecha_cacao.webp`) queda sin uso.

**Prueba disponible hoy:** capturas de captura georreferenciada de parcelas y de conteo por visión, sin cliente identificable.
**Espacio de caso:** reservado (§2).
**Enlace destacado:** Tecnología con drones → · **CTA:** Agenda tu diagnóstico

## `/sectores/avicultura` — [NUEVO]

**Titular:** De la planilla que se consolida cuando el lote ya cerró a la alerta que llega el martes

**Bajada:** En avicultura el costo de reaccionar tarde no se mide en meses sino en lotes. Conversión, mortalidad y consumo cuentan una historia todos los días, y esa historia normalmente vive en planillas que se revisan cuando ya no hay nada que corregir.

**Dónde suele empezar este sector:** escalón 3. Los indicadores existen y son estándar del sector; lo que falta es que lleguen a tiempo.

**Lo que solemos oír:** los indicadores llegan cuando el lote ya cerró. Puntos: El costo se mide en lotes · La historia vive en planillas · La desviación se ve al cierre · Granjas que no se comparan.

**Lo que hacemos aquí, por etapa:**

*Capturar y ver*
- Registro diario por galpón, capturado donde ocurre
- Conversión, mortalidad y consumo comparables entre lotes y entre granjas

*Automatizar y decidir*
- Alertas por desviación durante el lote, no al cerrarlo
- Detección de anomalías sobre el histórico acumulado
- Anticipación de resultado de lote a partir de los primeros días

**Recorrido (del galpón a la gerencia, antes de que el lote cierre) [AJUSTADO 2026-12-12]:**

- *Galpón · Cada día del galpón, registrado:* mortalidad, consumo y peso capturados en el galpón el mismo día, con sensores de ambiente donde aportan
- *Lote en curso · Corriges cuando todavía sirve:* alertas cuando conversión, mortalidad o consumo se apartan de lo esperado, y detección de anomalías durante el lote
- *Resultado · Ves el cierre desde los primeros días:* modelos que anticipan el resultado del lote con tiempo para cambiar el rumbo
- *Gerencia · Cada granja aprende de la mejor:* conversión, mortalidad y consumo comparables entre lotes y entre granjas

**Por qué nos entienden en este sector:** partimos de los indicadores que el sector ya usa. No proponemos métricas nuevas antes de que las que existen estén bien medidas.

**Imagen [AJUSTADO 2026-12-28]:** collage de tres paneles generados con IA (Google Flow) desde texto, con las reglas del ADR 0008 (modificación del 2026-12-28): un galpón de engorde, pollitos bajo la criadora y gallinas de postura con la banda de huevos. Encima va la capa de visión de LATCON, con etiquetas en inglés (*Ventilation*, *Sensors*, *Feeder line*, *Weight · On target*, *Brooder heater*, *Chicks*, *Laying hen*, *Egg belt*) y un aviso naranja, *Water intake · Early warning*, sobre los bebederos, porque el agua suele avisar primero de un problema de salud. Sin cifras ni personas. La caja del sensor se etiqueta *Sensors*, sin nombrar variables: la página nombra temperatura y humedad, y no ofrece medir amoníaco (decisión del usuario). En el menú va el mismo galpón de engorde, sin la capa (`public/verticals/avicultura_galpon_engorde.webp`, 2026-12-28); la foto de los pollitos (`avicultura_pollitos.webp`) queda sin uso.

**Prueba disponible hoy:** ninguna específica del sector. Ver §9 sobre si esta página entra en el primer lanzamiento.

## `/sectores/agricultura-protegida` — [NUEVO]

> Antes `/sectores/floricultura`. Se amplió a todo cultivo bajo cubierta (flores, hongos, hortalizas, frutos) con el foco en el control del microclima. "Agricultura protegida" es el término del sector en Latinoamérica; "ambiente controlado" va en la bajada y el SEO (2026-12-12, ver ADR 0008).

**Antetítulo:** Agricultura protegida

**Titular:** Del invernadero que se ajusta por recorrido al clima que se controla con datos

**Bajada:** Flores, hongos, hortalizas y frutos bajo cubierta dependen de lo mismo: temperatura, humedad, CO₂, riego y luz. Cuando el clima se mueve sin que nadie lo vea, la cosecha se corre, la calidad cae y la enfermedad ya te lleva ventaja.

**El problema (lo que solemos oír):** la botrytis apareció y nadie sabe qué noche empezó. En la página, los cuatro costos van como tarjetas a la derecha (Enfermedades que avanzan con la humedad · Plagas que se disparan con el calor seco · Aplicaciones a ciegas · Cosechas que no se pueden planear) y la ganancia cierra el párrafo de la izquierda.

Bajo cubierta, el clima explica buena parte de lo que después aparece en el cultivo. Una madrugada húmeda sin ventilar, un mediodía de calor seco o una semana con el CO₂ fuera de rango no se notan el día que pasan: se notan días después, en la planta y en la cosecha.

*Lo que cuesta un clima que nadie mide:*
- Enfermedades que avanzan con la humedad: botrytis y mildiu; en hongos, mancha bacteriana y moho verde
- Plagas que se disparan con calor y aire seco, como ácaros y trips
- Aplicaciones por calendario o de emergencia, porque no se sabe cuándo el riesgo es real
- Cosechas que se adelantan o se atrasan y calidad que cambia de una nave a otra

*Con el clima medido y controlado:* previenes en lugar de curar, aplicas cuando el riesgo es real y planeas la cosecha con fechas y calidad más predecibles.

**Recorrido (del clima que se controla a la cosecha que se planea):** cada tarjeta lleva una ganancia como título.

- *Clima · Ves el riesgo antes que la enfermedad:* sensores de temperatura, humedad, CO₂ y luz por nave, con histórico y alertas cuando una condición sale del rango sano del cultivo, antes de que aparezca el síntoma
- *Ventilación · El clima se corrige solo, aun de noche:* riego y ventilación automatizados según lo medido; la humedad que favorece la botrytis sale a tiempo, sin esperar al recorrido de la mañana
- *Nave o bloque · Cada aplicación, en su nave y su fecha:* labores, aplicaciones y producción registradas por nave, bloque, cama o estantería; qué se hizo, dónde y con qué resultado
- *Gerencia · Cosechas que se pueden planear:* producción y calidad por unidad de cultivo, cruzadas con el clima que tuvo cada una; sabes por qué una nave rindió distinto y anticipas la cosecha

**Por qué nos entienden en este sector:** trabajamos con la unidad real del cultivo —nave, bloque, cama o estantería— no con promedios de finca.

**Imagen [AJUSTADO 2026-12-28]:** collage de tres paneles generados con IA (Google Flow) desde texto, con las reglas del ADR 0008 (modificación del 2026-12-28): un invernadero de rosas de la Sabana, tomate con riego por goteo en bolsas de sustrato y un cuarto de hongos en estanterías. Rosas y tomate son los dos cultivos más extendidos bajo cubierta en Colombia, y los hongos representan la producción en estantería. Solo el panel de las rosas lleva la capa de visión de LATCON, con etiquetas en inglés (*Sensors*, *Ventilation*, *Crop bed*) y un aviso naranja, *Humidity · Early warning*, sobre un bloque, porque la humedad sin control es la que abre paso a los hongos. El tomate y los hongos van sin etiquetas (decisión del usuario). Sin cifras ni personas. En el menú se mantiene el invernadero de rosas.

**Prueba disponible hoy:** capturas de monitoreo de invernadero, sin cliente identificable.

---

## `/sectores/salud` — [NUEVO 2026-12-26]

> Texto vigente en `src/config/sitio/sectores.ts`; objetivos y límites en [objetivos-paginas.md](objetivos-paginas.md) §4 (ADR 0009). Para consultorios médicos y odontológicos, clínicas pequeñas e IPS.

**Hero:** De la consulta aislada al acompañamiento continuo, dentro y fuera del consultorio.

**Lo que solemos oír:** el paciente no vuelve a control, y no sabemos por qué. Citas que se pierden, controles que no se cumplen, información en varias partes y tiempo administrativo.

**Cómo se ve en tu operación:** agenda (recordatorios por la app del consultorio o por WhatsApp, solo con fecha, hora y lugar), entre consultas (orientación con los criterios del equipo; el diagnóstico siempre es del profesional), historia y datos (con la autorización del paciente) y dirección (quién volvió y quién no).

**Imagen [AJUSTADO 2026-12-28]:** collage de tres paneles generados con IA (Google Flow) desde texto, con las reglas del ADR 0008 (modificación del 2026-12-28). Muestra un odontólogo que le explica a una paciente su plan de cuidado en el monitor junto a la silla, una médica que revisa en su escritorio la historia del paciente, y en casa un reloj inteligente junto a un celular. Las pantallas las diseñó LATCON y se montaron sobre las imágenes, con la letra y el naranja del sitio, palabras en inglés y sin cifras ni datos clínicos:

- un plan por etapas, con la próxima cita y los recordatorios;
- la historia unificada, con el pulso que llega del reloj;
- el aviso *Check-up due* con *Confirm* y *Reschedule*.

Encima va la capa de visión, con etiquetas en inglés (*Care plan · Shared*, *Patient record · Unified*, *Wearable · Synced*) y un aviso naranja, *Check-up due · Reminder sent*, sobre el celular, porque el dolor de la página es el paciente que no vuelve a control. Nadie aparece de frente. Del odontólogo se ve parte del perfil y de la paciente apenas la nariz de lado, y ninguno es reconocible al tamaño del hero (aceptado por el usuario). En el menú va la escena del odontólogo con su pantalla, sin la capa (`public/verticals/salud_odontologo_plan.webp`, 2026-12-28), porque en la foto anterior del consultorio las caras se veían de frente; esa foto (`salud_consultorio.webp`) queda sin uso.

**Cierre:** Tus criterios, tus pacientes, su autorización.

---

# 4. Páginas de solución

> **Objetivos vigentes (2026-12-13):** el objetivo de cada sección, a quién le habla y los detonantes por sector están en [objetivos-paginas.md](objetivos-paginas.md) (ADR 0009). Lo de aquí sobre objetivos queda como historia.

**Esqueleto fijo para las siete.** La repetición es lo que instala el modelo mental:

1. Titular de transición ("de X a Y")
2. `EscaleraContextual` con el escalón actual resaltado
3. Dónde estás si esto te suena
4. Qué construimos
5. Lo que cambia
6. **Qué necesitas antes** → enlace al escalón anterior
7. **Qué viene después** → enlace al escalón siguiente
8. Caso + CTA

## `/soluciones` — overview [NUEVO]

**Titular:** Seis etapas. La mayoría entra por la que le duele hoy.

**Bajada:** No es un catálogo donde se elige lo que suena mejor. Es un recorrido con orden: sin dato capturado no hay tablero, sin tablero no hay modelo que sirva, y sin nada de eso no hay proceso que se resuelva solo. Le decimos en qué escalón está aunque implique decirle que todavía no necesita lo que vino a pedir.

Las tres familias con su titular de transición, y dentro de cada una las páginas hijas.

**Cierre:** ¿No sabes en qué escalón estás? Averígüelo en cinco minutos →

## `/soluciones/estrategia-e-indicadores` — [NUEVO] · escalón 1

**Titular:** Del plan en el papel al plan en marcha *(antes: De la estrategia en el papel al indicador que alguien mira el lunes; acortado el 2026-12-13)*

**Dónde estás si esto te suena:** Hay objetivos definidos, hay reuniones de seguimiento, y aun así nadie sabe con certeza si el mes va bien. Cada área lleva sus propios números y ninguno se puede comparar con el otro.

**Qué construimos:**
- **Despliegue de objetivos.** De la estrategia declarada a lo que cada área hace el lunes.
- **Diseño de indicadores.** Qué medir, con qué meta y con qué frecuencia. Pocos y comparables, no un catálogo.
- **RPPA.** La rutina de gestión en el nivel operativo: que el indicador se mire, se discuta y produzca una acción.
- **Acompañamiento directivo.** Seguimiento por resultados con los equipos que deciden.

**Lo que cambia:** El indicador deja de ser un número que se reporta y pasa a ser un número que cambia decisiones.

**Qué necesitas antes:** Nada. Este es el primer escalón, y es donde debería empezar cualquiera que no esté seguro de qué medir.

**Qué viene después:** Definido el indicador, hay que conseguir el dato que lo alimenta. Eso es *capturar el dato* →

**Y esto es lo que nos hace distintos:** una consultoría entrega el documento con los indicadores y se va; después alguien tiene que conseguir el dato, armar el tablero y sostener la rutina, y ahí es donde el tablero muere. Nosotros hacemos las dos mitades. El indicador no se queda en el papel porque los cinco escalones siguientes existen.

## `/soluciones/captura-de-datos` — [NUEVO] · escalón 2

**Titular:** Del dato que nace y se pierde al dato que llega

**Dónde estás si esto te suena:** Ya sabes qué quieres medir. El problema es que el dato nace en un cuaderno, en un WhatsApp o en la cabeza de alguien, y todo lo que viene después hereda ese vacío.

**Qué construimos:**
- **Sensores y actuadores.** Condiciones medidas en continuo, sin que nadie tenga que ir a mirar.
- **Captura móvil que funciona sin señal.** El registro se guarda en el dispositivo y sube cuando vuelve la conexión. Nunca se bloquea por falta de red.
- **Drones.** Levantamiento aéreo de información que a pie tomaría días. Ver la línea completa →

**Lo que cambia:** El dato deja de depender de que alguien se acuerde de anotarlo.

**Qué necesitas antes:** Saber qué vale la pena registrar. Si no está claro, empieza en *definir qué medir* →

**Qué viene después:** Con el dato llegando, se puede ver lo que pasa →

## `/soluciones/drones` — [FUENTE: brief del módulo] · dentro del escalón 2

**Titular:** Del recorrido a pie a la vista completa del lote *(antes: Del recorrido a pie a la información de todo el lote; acortado el 2026-12-13)*

**Bajada:** Integramos drones, sensores, datos y analítica para ayudar a productores y organizaciones agrícolas a mejorar la eficiencia de sus operaciones y tomar mejores decisiones en campo.

> **[AJUSTADO 2026-12-13]** Misma estructura que las páginas de frente: hero · Dónde estás · Qué incluye · cierre. Sale "Cómo trabajamos" (el método queda en el home) y el bloque de posicionamiento entra como respuesta en "Dónde estás".

**Dónde estás:** Recorrer el lote a pie toma días y siempre quedan zonas sin ver. Cuando el problema se nota desde el camino, ya avanzó, y lo que se observa en cada visita queda en notas y fotos sueltas que no se pueden comparar de una visita a la siguiente.

- *¿Qué veo con un dron que no vea recorriendo el lote?* El lote entero en una sola salida, no solo lo que alcanzas a caminar. Las imágenes multiespectrales muestran diferencias de vigor entre zonas que a simple vista no se distinguen y te dicen a dónde ir primero.
- *¿Solo me venden el equipo?* No. Combinamos equipo, configuración, capacitación, datos y acompañamiento, y definimos la solución según tu cultivo, tu operación y tus objetivos. Trabajamos con equipos DJI.
- *¿Qué pasa con las imágenes después del vuelo?* Se procesan y se convierten en mapas del lote que puedes comparar de una visita a la siguiente, integrados con el resto de la información de tu operación.
- *¿Qué cambia para mi equipo?* Menos tiempo recorriendo sin saber a dónde ir y más tiempo actuando donde hace falta. Cada vuelo queda registrado y georreferenciado, listo para comparar con el anterior.

**Qué incluye · Del vuelo al mapa, y del mapa a la decisión:** Monitoreo RGB y multiespectral · Levantamiento y mapeo · Posicionamiento de alta precisión (RTK) · Datos que se convierten en decisiones · Configuración y capacitación · Acompañamiento en campo (sin pulverización: ADR 0007)

**Cierre:** ¿Quieres conocer qué solución con drones puede aplicarse a tu operación? Hablemos de tu proyecto →

> Recordatorio de redacción: el modelo del equipo va al final de cada bloque como dato técnico, nunca como encabezado. Si el modelo encabeza, es catálogo. Y el bloque final es el que evita que la página se lea como venta de equipo: el dron no es el producto, es el primer escalón.

## `/soluciones/visibilidad-operativa` — [ACTUAL, reencuadrado] · escalón 3

**Titular:** Del dato disperso a la decisión oportuna *(antes: Del reporte que llega tarde a la señal que llega a tiempo; acortado el 2026-12-13)*

**Dónde estás si esto te suena:** El dato existe y está capturado, pero vive en varios sistemas y consolidarlo es trabajo de alguien todas las semanas.

**Qué construimos [ACTUAL]:** Tu operación genera datos en múltiples sistemas. Los conectamos, los organizamos y los convertimos en señales claras para que tu equipo actúe.
- Tus fuentes de datos conectadas en un solo lugar, sin consolidación manual
- Tableros operativos actualizados en tiempo real, sin depender de reportes manuales
- Alertas que llegan antes de que el problema sea visible

**Lo que cambia [ACTUAL]:** Menos tiempo esperando datos. Decisiones que llegan cuando todavía sirven para actuar.

**Qué necesitas antes:** Que el dato exista y esté llegando. Si todavía nace en papel, empieza en *capturar el dato* →

**Qué viene después:** Ver lo que pasa es necesario, pero sigue exigiendo que alguien mire y actúe. El siguiente paso es *automatizar* →

## `/soluciones/automatizacion` — [ACTUAL, reencuadrado] · escalón 4

**Titular:** Del proceso que depende de alguien al proceso que corre solo

**Dónde estás si esto te suena:** Ya ve lo que pasa. El problema es que entre verlo y que algo cambie hay tres personas, dos correos y un archivo.

**Qué construimos [ACTUAL]:** Cada proceso manual es un punto de fallo. Identificamos cuáles frenan tu operación y los convertimos en flujos automáticos, trazables y confiables.
- Procesos manuales convertidos en flujos automáticos, validados y trazables
- ERP, apps, formularios y mensajería integrados en un solo flujo de información
- Agentes de IA que ejecutan tareas repetitivas, sin intervención humana

**Lo que cambia [ACTUAL]:** Operación que fluye sin cuellos de botella, con trazabilidad completa y capacidad de crecer sin agregar complejidad.

**Qué necesitas antes:** Ver lo que pasa. No se automatiza un proceso que todavía no se entiende →

**Qué viene después:** El proceso ya corre solo, pero sigue reaccionando a lo que ya ocurrió. El siguiente paso es *anticipar* →

## `/soluciones/inteligencia-predictiva` — [ACTUAL, reencuadrado] · escalón 5

**Titular:** Del informe de ayer a la alerta de mañana *(antes: De explicar lo que pasó a saber lo que viene; acortado el 2026-12-13)*

**Dónde estás si esto te suena:** Los tableros ya explican bien el mes anterior. Lo que falta es enterarse antes, no después.

**Qué construimos [ACTUAL]:** Tu equipo ya toma decisiones todos los días. La diferencia es si las toma con datos del pasado o con modelos que ven lo que viene — antes de que sea urgente.
- Modelos predictivos para demanda, inventario y cuellos de botella
- Sistemas que aprenden del comportamiento de tu operación y mejoran sus recomendaciones con el tiempo
- Análisis visual automatizado para operaciones donde el ojo humano no escala

**Lo que cambia [ACTUAL]:** Decisiones basadas en lo que viene, no en lo que ya pasó. Problemas detectados antes de que tengan costo visible.

**Qué necesitas antes:** Histórico. Un modelo sin datos acumulados es una opinión con matemáticas. Si todavía no los tiene, el camino empieza en *capturar el dato* →

**Qué viene después:** El modelo avisa, pero alguien tiene que atender el aviso. El último escalón es que *se resuelva solo* →

## `/soluciones/zero-touch` — [NUEVO] · escalón 6

**Titular:** De la alerta que alguien tiene que atender al caso que se cierra solo

**Dónde estás si esto te suena:** El sistema ya avisa a tiempo y con buen criterio. Pero cada aviso sigue consumiendo el tiempo de una persona, y son muchos avisos.

**Qué construimos:**
- **Comprensión sin fricción.** Preguntar en lenguaje natural sobre la operación y recibir la respuesta, sin buscar en un tablero ni pedirle un reporte a nadie.
- **Resolución de extremo a extremo.** El sistema detecta la situación, decide qué hacer, lo ejecuta y cierra el caso.
- **Arquitectura agéntica.** Varios agentes especializados que se coordinan, con herramientas propias y memoria del proceso.
- **Control y trazabilidad.** Qué decide solo, qué requiere aprobación humana y qué queda registrado. Los límites se definen contigo antes de encender nada.

**Lo que cambia:** Es la única etapa que reemplaza horas de operación en vez de mejorarlas. Los cinco escalones anteriores hacen que tu equipo trabaje mejor; este hace que no tenga que trabajar en eso.

**Qué necesitas antes:** Anticipar. Un sistema no puede resolver solo lo que todavía no sabe predecir →

**Qué viene después:** Nada. Este es el último escalón, y llegar aquí sin haber recorrido los anteriores no funciona: un agente sobre datos que no existen automatiza el error.

> El bloque de control no es una concesión, es lo que hace vendible el resto. La objeción siempre es "¿y si se equivoca?".

---

# 5. `/desarrollo-a-la-medida` — [NUEVO]

**Titular:** Lo que construimos en cada escalón

**Bajada:** No somos una agencia que recibe especificaciones ni una consultora que entrega recomendaciones. El mismo equipo que entiende tu operación es el que escribe el código — y por eso la escalera se puede recorrer completa con un solo interlocutor.

**Capacidades, agrupadas por escalón, con captura propia y sin cliente identificable:**

*Capturar*
- Aplicaciones móviles que funcionan sin conexión y sincronizan al recuperar señal
- Captura georreferenciada de parcelas y activos
- Integración con sensores y equipos en campo

*Ver*
- Plataformas multi-tenant con control de acceso, roles y auditoría
- Tableros conectados a la fuente, sin consolidación manual
- Integración entre sistemas que hoy no se hablan

*Decidir*
- Visión por computador para conteo y detección en campo
- Modelos predictivos sobre operación real
- Agentes y sistemas multiagente

**Cierre:** Lo que construimos se te transfiere. Sin dependencia del proveedor.

---

# 6. `/nosotros` — [ACTUAL, reescrito]

**Titular:** El equipo que entiende tu operación y construye la solución

**Bajada [REEMPLAZA la frase que se retira]:**
Ingeniería de operaciones, desarrollo propio y gestión por resultados, trabajando como un solo equipo desde el diagnóstico hasta la implementación. Definimos qué medir y después lo construimos — por eso el indicador no se queda en el papel.

> Se retira: "No somos una agencia de desarrollo ni una consultora de estrategia". Contradice la línea de estrategia e indicadores y define a LATCON por lo que no es. Y el reemplazo dice implícitamente la escalera completa en una frase: definir, construir, sostener.

**Los tres socios, sin años:**

**Luis Ramírez** — Operación · Datos · Arquitectura
Ingeniero industrial. Automatización de procesos de información, analítica de datos e implementación de modelos de IA en logística, agroindustria y educación.

**John Ramírez** — Desarrollo · IA · Cloud
Desarrollo de aplicaciones, machine learning, visión computacional y sistemas multiagente en la nube. Implementación en petróleo, gas y energía.

**César Ramírez** — Estrategia · Resultados
Implementación de estrategias operativas y gestión por resultados en distribución, telecomunicaciones y ventas.

**Etiquetas [ACTUAL]:** Operación · Datos · Automatización · Analítica · IA · SaaS · Visión · Multiagentes

---

# 7. `/metodo` — [ELIMINADA, ADR 0008]

> Las cuatro etapas pasaron al home (`/#metodo`). Lo que sigue queda como historia.

Las cuatro etapas se conservan textuales, cada una con su resultado. Se agregan dos bloques:

**#que-es-la-fase-0 [NUEVO]**

**Titular:** Por qué no cotizamos antes de entender

**Texto:** Antes de proponer nada hacemos un levantamiento sin supuestos: qué sistemas existen, qué datos hay de verdad, quién hace qué hoy y dónde se rompe. Suena obvio y casi nadie lo hace, porque toma tiempo y no se factura. Lo hacemos igual, porque una propuesta construida sobre supuestos se cae en la implementación — y ahí ya es caro para todos.

**#metodo-y-escalera [NUEVO]**

**Titular:** El método es nuestro. La escalera es suya.

**Texto:** Las cuatro etapas de arriba son cómo ejecutamos un proyecto. La escalera de seis escalones es hasta dónde llega tu operación. Un proyecto puede subir un escalón o dos; nadie sube seis de una vez. En el diagnóstico te decimos en cuál estás y cuál sigue, aunque la respuesta sea que todavía no necesitas lo que viniste a pedir.

---

# 8. Autodiagnóstico — [NUEVO]

La segunda vía de conversión, y la pieza que vuelve accionable la escalera.

**Patrón de referencia:** un evaluador gratuito atado a una línea de servicio, donde el visitante aporta información propia y recibe un resultado personalizado. Califica el prospecto y captura el contacto sin exigir una llamada.

**Formato:** 6 a 8 preguntas cerradas, tres minutos.

**Qué devuelve:**
- El escalón en el que estás hoy
- Qué te falta para el siguiente
- Un enlace a la página de solución correspondiente
- La opción de agendar, con el resultado ya en contexto

**Qué le da al CRM:** el escalón entra como campo calificado, no como un correo suelto. Se puede segmentar el pipeline por escalón y saber qué escalón convierte mejor.

**Preguntas propuestas:**
1. ¿Tus indicadores están definidos y son los mismos para todas las áreas?
2. ¿El dato de la operación se registra donde ocurre o se digita después?
3. ¿Cuánto tardas en saber cómo va el mes?
4. ¿Cuántas personas tocan un dato antes de que llegue a una decisión?
5. ¿Tus sistemas se hablan entre sí?
6. ¿Te enteras de los problemas antes o después de que tengan costo?
7. ¿Cuántas horas al mes se van en tareas que siempre son iguales?
8. ¿Tienes histórico acumulado de tu operación?

---

# 9. Lo que todavía falta

| Falta | Quién lo consigue | Bloquea |
|---|---|---|
| Primer caso publicable | Se produce solo cuando cierre un proyecto | Nada. El sitio está diseñado para no depender de eso |
| Naranja y tipografía del CSS | Luis, 30 minutos | El archivo de tokens |
| Capturas propias de producto sin cliente identificable | Luis y John | `/desarrollo-a-la-medida` |
| Material audiovisual de drones, propio o con licencia | Comercial | `/soluciones/drones` y `/lp/drones` |
| Lógica de puntuación del autodiagnóstico | Luis | La segunda vía de conversión |

**Ninguno bloquea el arranque.** El home queda completo con la franja de sectores, y las cuatro páginas de sector se sostienen con capacidad y capturas propias. El único que conviene evaluar es `/sectores/avicultura`, que es el que menos material propio tiene: si no hay ni una captura del sector, mejor dejarlo fuera del primer lanzamiento que publicarlo flaco.

---

# 10. Una advertencia sobre capacidad

El sitio y SierraCol compiten por la misma persona. SierraCol son 16 semanas con hitos de cobro atados a fechas; el sitio no tiene fecha externa. Cuando dos cosas compiten y solo una tiene fecha, la que no la tiene se detiene.

Dos formas de que no pase: darle al sitio una fecha propia atada a algo real —la próxima feria funciona bien— o aceptar explícitamente que arranca después del Sprint 2 de SierraCol y decirlo, en vez de descubrirlo en noviembre.

---

*Documento de trabajo — el copy marcado [NUEVO] es propuesta, no versión final.*

**Revisión de recorrido del 2026-12-13.** Se entró a las 14 páginas y a la 404, a 1440 y a 390 px, haciendo scroll en cada una. No hay desbordes, imágenes rotas, contenido que se quede invisible ni errores de consola (el único 404 es el de la página 404). Ajustes:
- En "Dónde estás" las dos columnas aparecen juntas, no un lado y luego el otro (`RevealGrupo`). En escritorio, el encabezado acompaña el scroll mientras se leen las preguntas.
- Los enlaces de etapa del recorrido de los sectores tienen 32 px de alto en móvil, para que sean fáciles de tocar.
- El cierre del inicio queda sin foto ni numerales, en dos columnas.
- Las bajadas de los servicios hablan a quien decide y de lo que gana; los titulares están en la nota de titulares.
