# LATCON · Objetivos de las páginas y sus secciones

Fecha: 2026-12-13 · Decisión: [ADR 0009](decisiones/0009-a-quien-le-habla-el-sitio.md)

Este documento dice **para qué está cada sección** del sitio, a quién le habla y qué debe concluir esa persona. Todo texto nuevo o corregido se revisa contra él. El texto vigente de cada página está en `src/config/sitio/`; la historia del copy, en [contenido-sitio.md](contenido-sitio.md).

Manda sobre lo que digan del inicio, los sectores y los servicios `contenido-sitio.md` (§1, §3 y §4) y `recomendaciones-sitio.md` (§1.5 y §1.6), escritos para la escalera que salió en el ADR 0008.

---

## 1. A quién le hablamos

**Quien aprueba y paga es la dirección o gerencia:** el dueño, el gerente general o, en las medianas, la junta o un socio. Ha vivido la dificultad en su operación y tiene los recursos. Pero casi nunca decide solo: alguien impulsa la compra por dentro y alguien puede frenarla. Además, prefiere formarse una opinión antes de hablar con un vendedor, así que **el sitio tiene que responder solo sus preguntas**.

| Papel | Quién suele ser | Qué le importa | Qué teme | Qué debe encontrar en el sitio |
|---|---|---|---|---|
| **Aprueba y paga** | Dueño, gerente general; junta o socio en las medianas | Control, rentabilidad, decidir a tiempo, no depender de una persona | Pagar y no ver resultados; un costo que crece; repetir un software que nadie usó | Su problema dicho en su idioma, la ganancia, cómo se empieza en pequeño y qué se lleva del diagnóstico |
| **Impulsa por dentro** | Jefe de operaciones, de producción, de granja o de finca; director técnico; en salud, la coordinadora | Menos reprocesos y menos reportes a mano; quedar bien ante la gerencia | Que le caiga todo el trabajo; un fracaso a su nombre | Una página de su sector y de su área que pueda reenviar, y qué se le pide a su equipo |
| **Evalúa** | Sistemas, el contador, el agrónomo, el veterinario, el comprador o el auditor | Que se integre con lo que ya existe, que los datos estén seguros, que funcione sin señal | Quedar dependiendo del proveedor; la ciberseguridad | Integración, propiedad de los datos, funcionamiento sin conexión, "no cambiamos lo que funciona" |
| **Usa** | Operarios, galponeros, supervisores, monitores; en salud, el paciente | Que sea fácil y no le sume trabajo | Que lo vigilen o lo reemplacen; una herramienta difícil | Que se reporta desde el celular, que hay capacitación y acompañamiento |

**Regla de reparto:** el inicio le habla a quien aprueba. Los sectores y los servicios le hablan a quien aprueba y, además, le dan a quien impulsa y a quien evalúa lo que necesitan para defender la decisión dentro de la empresa.

**Lo que más frena a las pymes colombianas** son la conectividad y el costo, no el rechazo de su gente. Por eso el sitio deja ver que se trabaja sin señal y que se empieza por etapas. La adopción se trata como un tema de diseño y de acompañamiento, nunca como resistencia de las personas.

---

## 2. Reglas de redacción

1. **Sin cifras**, salvo que sean absolutamente necesarias. Las cifras del sector cambian y van en un futuro blog, citadas con su fuente. Nunca se muestran cifras de resultado de LATCON (regla 6 de `CLAUDE.md`).
2. **Sin fechas ni plazos**, ni de normas ni de proyectos. La urgencia se transmite con un mensaje general: "los compradores ya piden…", "cada lote que se pierde…".
3. **Sin promesas de cumplimiento.** No se dice "cumples el EUDR" ni "cumples la norma". Se dice qué evidencia organizamos y para quién.
4. **Sin clientes ni negociaciones.** Lo que se está negociando con un cliente se describe de forma general, como algo que podría necesitar cualquier empresa del sector (regla 7).
5. **El problema es de sistemas y de tiempo, no de las personas.** Se respeta la formación y la experiencia de cada sector.
6. **La persona decide.** Cuando hay IA o automatización, el profesional, el ingeniero o el gerente fija los criterios y aprueba. Nunca "sin intervención humana" ni "control autónomo".
7. **Tú, "de X a Y" y un solo botón:** "Contáctanos", que lleva a `/agenda`.
8. **Publicar o reservar** (§6): antes de publicar una frase, se le hacen dos preguntas.

---

## 3. Inicio (`/`)

**Objetivo de la página:** que quien aprueba entienda en segundos qué resuelve LATCON, confíe lo suficiente para seguir y vaya a su sector, a su servicio o a "Contáctanos". El inicio reparte; el detalle vive en las páginas interiores.

| Sección | Objetivo | Le habla a | Qué debe concluir | Lleva a |
|---|---|---|---|---|
| **Hero** ("Inteligenc*IA* al servicio de la Gestión", con las imágenes que rotan y los cuatro frentes) | Decir en una frase qué hace LATCON y que hay cuatro frentes posibles | Quien aprueba | "Esto es para la gestión de mi operación, no tecnología por la tecnología" | Su frente, "Método de trabajo" y "Contáctanos" |
| **Tecnologías con las que trabajamos** | Mostrar solvencia técnica sin revelar hardware ni proveedores | Quien evalúa | "Trabajan con plataformas serias" | — |
| **Servicios** (los cuatro frentes) | Que se reconozca en uno de los frentes y sepa que el software lo desarrollamos nosotros | Quien aprueba y quien impulsa | "Mi problema está en este frente y puedo empezar por ahí" | La página del frente |
| **Pausa** ("Primero *entendemos*, luego construimos") | Bajar el temor a otra implementación fallida | Quien aprueba | "No me van a vender algo antes de entender mi operación" | — |
| **Método de trabajo** (cuatro etapas) | Mostrar que se avanza por etapas, cada una con un resultado | Quien aprueba y quien evalúa | "Empiezo en pequeño y veo resultados antes de seguir" | — |
| **Cierre** (tres pasos) | Quitar la incertidumbre de qué pasa después de hacer clic | Quien aprueba | "Son 30 minutos y me llevo una recomendación aunque no contrate" | `/agenda` |

---

## 4. Páginas de sector (`/sectores/[sector]`)

**Objetivo de la plantilla:** son la prioridad del sitio. Son el destino del QR en las ferias del sector y la página que la gente encuentra buscando en Google. Tienen que lograr que quien llega piense "conocen mi operación", que vea el detonante que lo apura y la ganancia que busca, y que quien impulsa pueda reenviarla a la gerencia. El sector dice cómo se ve el problema en su operación; el servicio dice qué hacemos (ADR 0008).

| Sección | Objetivo | Le habla a | Qué debe concluir | Lleva a |
|---|---|---|---|---|
| **Hero** (antetítulo con el sector, "de X a Y") | Nombrar el cambio que busca el sector, en su idioma | Quien aprueba | "Este es exactamente mi problema" | "Contáctanos" |
| **Lo que solemos oír** (idea a la izquierda, puntos a la derecha) | Que se reconozca en frases de su sector y vea el detonante | Quien aprueba y quien impulsa | "Nos pasa esto, y cada vez es más urgente" | — |
| **Cómo se ve en tu operación** (recorrido por cuatro áreas) | Mostrar cómo se ve resuelto en cada área de su operación y qué frentes intervienen | Quien impulsa y quien evalúa | "Sé por qué área empezar y qué se le pide a mi equipo" | La página de cada frente |
| **Casos** (vacío hasta tener casos publicables) | Dar prueba cuando exista | Todos | — | — |
| **Cierre** | Invitar a revisar su caso concreto | Quien aprueba | "Vale la pena conversar sobre mi operación" | `/agenda` |

### Detonantes por sector

Se dicen como mensaje general, sin cifras ni fechas. Sirven para "Lo que solemos oír", para las bajadas y para el cierre.

| Sector | Detonantes | Mensaje general | Ganancia que se nombra |
|---|---|---|---|
| **Energía, petróleo y gas** | Producción diferida por bloqueos y orden público; fallas de equipos de extracción, sobre todo eléctricas, que avisan antes de ocurrir; mantenimiento correctivo e intervenciones costosas; repuestos que se piden por si acaso o llegan tarde | "Cuando no se puede llegar al campo, se sigue viendo el pozo." · "La falla avisa antes; lo que falta es verla a tiempo." | Ver cada pozo sin ir al campo; anticipar la falla; ir al pozo cuando hace falta, no para enterarse; pedir el repuesto a tiempo |
| **Agroindustria** (cacao, café, palma y aguacate, en una sola página) | Los compradores europeos ya exigen demostrar el origen de cada lote, parcela por parcela, libre de deforestación (café, cacao y palma); las certificaciones (Fairtrade, Rainforest Alliance, GlobalG.A.P.) piden georreferenciación y el registro de cada entrega; para el aguacate Hass, el registro de predio exportador del ICA y GlobalG.A.P.; cada comprador pide los datos en un formato distinto | "El dato que pide el comprador y el que pide el auditor es el mismo: tenerlo una vez, bien." · "Organizamos la evidencia de origen que tu exportador necesita." | Seguir vendiendo a los mercados exigentes; llegar preparado a la auditoría; registrar en campo aunque no haya señal |
| **Avicultura** | Mortalidad por calor, amoníaco o ventilación; la integradora liquida el lote por sus indicadores; la bioseguridad del ICA exige registros; alertas sanitarias; el costo del alimento; el relevo generacional en el campo | "Un lote se puede perder en una sola tarde." · "Lo que no se corrige durante el lote se paga en la liquidación." · "Lo que no está registrado no existe para el ICA ni para tu comprador." | Lotes parejos; alertas a tiempo; la liquidación y la bioseguridad listas sin armarlas a mano |
| **Agricultura protegida** | El costo de la mano de obra y la escasez de personal; el clima bajo cubierta que dispara enfermedades (botrytis) y plagas; las rondas y los registros manuales; las exigencias de los compradores de exportación | "Depender menos de las rondas para saber qué pasa en cada nave." · "Ver el riesgo antes de que aparezca la enfermedad." | Riego y ventilación automáticos; anticipar enfermedades; producción por nave y bloque |
| **Salud** (consultorios médicos y odontológicos) | Pacientes que no asisten o no vuelven a control; la información del paciente dispersa en varios programas y apps; la carga administrativa del profesional; las exigencias de reporte | "Entre una consulta y otra, el paciente decide solo." · "El paciente vuelve cuando debe, y sabe por qué." | Acompañar al paciente dentro y fuera del consultorio, con los criterios del profesional; menos tiempo administrativo |

**Agroindustria · ventajas de las certificaciones:** se pueden nombrar sin cifras: precio mínimo y prima de Fairtrade, que la asamblea decide en qué invertir la prima (también en trazabilidad) y el acceso a mercados exigentes. LATCON no certifica: organiza los registros y la georreferenciación que la certificación pide.

**Salud · límites de redacción:**
- Orientar al paciente cabe en la teleorientación de la Resolución 1644 de 2026: informar, identificar alertas y recomendar consultar. No diagnosticar ni recomendar tratamientos.
- Decir siempre que el profesional define los criterios y que el paciente sabe que hay IA. Si la IA decidiera sola, podría considerarse un dispositivo médico ante el INVIMA.
- Los datos de salud son sensibles: cada fuente y cada tipo de aviso los activa el paciente, con su autorización.
- Los avisos llegan por la app del consultorio o por WhatsApp, según lo que pida cada cliente. Llevan solo logística (fecha, hora, lugar); nunca información clínica.
- Las funciones para el paciente se presentan como algo que ofrece el consultorio: "tus pacientes reciben…".
- Titular: *De la consulta aislada al acompañamiento continuo, dentro y fuera del consultorio*.

---

## 5. Páginas de servicio (`/soluciones/[frente]` y `/soluciones/drones`)

**Objetivo de la plantilla:** que quien impulsa y quien evalúa entiendan qué hacemos en ese frente, que se resuelvan sus objeciones y que tengan con qué convencer a la gerencia. Quien aprueba encuentra la ganancia en el hero.

| Sección | Objetivo | Le habla a | Qué debe concluir | Lleva a |
|---|---|---|---|---|
| **Hero** (antetítulo con el frente, "de X a Y", bajada con la ganancia, composición) | Nombrar el cambio y la ganancia para quien decide | Quien aprueba | "Esto es lo que gano" | "Contáctanos" |
| **Dónde estás · Las preguntas que nos hacen** | Resolver las objeciones: sistemas existentes, conectividad, adopción, desarrollo propio, y más adelante costo y cómo se empieza | Quien evalúa y quien impulsa | "No tengo que cambiarlo todo, funciona en mi realidad y no quedo amarrado" | — |
| **Qué incluye** (seis tarjetas) | Mostrar las capacidades del frente por categoría, sin arquitectura ni proveedores | Quien impulsa | "Cubren lo que necesito y sé qué pedir" | — |
| **Cierre** | Llevar a la conversación | Quien aprueba | "Hablemos de mi operación" | `/agenda` |

**Energía y el ajuste automático de equipos:** el ajuste automático de los equipos de extracción a su punto óptimo no se destaca. Los variadores ya lo traen y no es un dolor documentado del sector (ADR 0009).

---

## 6. Qué se publica y qué se reserva

Antes de publicar una frase se le hacen dos preguntas: **¿ayuda al cliente a decidir si le conviene conversar?** y **¿le ahorraría trabajo a un competidor que quiera cotizar contra nosotros?** Se publica si la primera respuesta es sí y la segunda es no.

| Se publica | Se reserva para la conversación comercial |
|---|---|
| El problema en el idioma del sector y quién lo vive | La arquitectura concreta: sensores, protocolos, nube, modelos |
| La ganancia que se busca, sin cifras | Proveedores y modelos de hardware (en drones, la marca DJI sí; los modelos, no) |
| Qué se mide, en categorías y sin umbrales | Precios y modelo de cobro |
| Capacidades y tecnologías solo por nombre (plataformas y lenguajes) | El plan con entregables, cronograma y equipo |
| El método en cuatro etapas con nombre | Indicadores propios, umbrales y reglas de alerta |
| Cómo se empieza y qué se lleva del diagnóstico | Casos con detalle técnico o de resultados, y pantallas reales |
| Preguntas frecuentes sobre objeciones | Lo que se negocia con un cliente |

La ventaja frente a la competencia está en la primera fila: la mayoría de las consultoras describe el problema del sector en una frase genérica. LATCON lo cuenta en el idioma del sector y con profundidad.

---

## 7. `/nosotros` y `/agenda`

| Página · sección | Objetivo | Le habla a | Qué debe concluir | Lleva a |
|---|---|---|---|---|
| **`/nosotros` · Hero** | Mostrar que es un equipo que entiende la operación y construye la solución | Quien aprueba | "Hay personas detrás que saben de operación, no solo de tecnología" | — |
| **`/nosotros` · Equipo** | Mostrar a quién va a conocer en la conversación y qué sabe hacer cada uno | Quien aprueba y quien evalúa | "Ya sé con quién voy a hablar" | — |
| **`/nosotros` · Cierre** | Llevar a la conversación | Quien aprueba | "Hablemos" | `/agenda` |
| **`/agenda` · Reserva** | Agendar sin fricción y con la autorización de datos clara | Quien aprueba o quien impulsa | "Fue fácil y sé qué va a pasar" | Confirmación |
| **`/agenda` · Qué esperar** | Quitar el temor a una reunión de ventas | Quien aprueba | "No es una visita comercial: me llevo una recomendación" | — |

---

## 8. Cómo revisar un texto contra este documento

1. ¿A qué papel le habla la sección, según las tablas? ¿Le habla a ese papel?
2. ¿Nombra la ganancia, o solo describe la tecnología?
3. Si es un sector, ¿se ve el detonante como mensaje general?
4. ¿Tiene cifras, fechas, promesas de cumplimiento o nombres de clientes? Hay que sacarlos.
5. ¿Pasa las dos preguntas de publicar o reservar?
6. ¿Respeta a las personas del sector y deja la decisión en una persona?

## Decisiones abiertas que afectan los objetivos

- **Lógica de costos y piloto:** una sexta pregunta en cada servicio ("¿Cuánto cuesta y cómo empezamos?"), explicando de qué depende el valor sin dar cifras. Si se ofrece un piloto con nombre y alcance fijos, y si se cobra, lo decide la dirección.
- **Blog:** donde irían las cifras del sector citadas con su fuente. Hoy fuera del sitio, como `/recursos` (paso 6).
