# 0009 · A quién le habla el sitio

Fecha: 2026-12-13
Estado: aceptada (paso 8b). El texto de las páginas se ajusta en una revisión aparte, cambio por cambio.

## Contexto
Los objetivos de cada sección estaban escritos para la escalera de seis escalones (`recomendaciones-sitio.md` §1.5 y §1.6, `contenido-sitio.md` §1, §3 y §4). El ADR 0008 la reemplazó por cuatro frentes, pero los objetivos no se actualizaron. Además, `product-marketing.md` dejaba sin definir quién decide la compra.

La dirección planteó una hipótesis: decide la dirección o gerencia, que tiene los recursos y ha vivido la dificultad en su operación. Pidió verificarla con estudios de compra B2B, transformación digital en Colombia, gremios de cada sector, sitios de referencia y competidores. También pidió agregar un sector de salud.

## Decisión

**Audiencia**
- La hipótesis se confirma con un matiz. **Quien aprueba y paga es la dirección o gerencia, pero casi nunca decide sola.** Hay cuatro papeles: quien aprueba y paga, quien impulsa por dentro, quien evalúa y quien usa.
- El inicio le habla a quien aprueba. Los sectores y los servicios le hablan, además, a quien impulsa y a quien evalúa.
- El detalle está en [objetivos-paginas.md](../objetivos-paginas.md), que pasa a ser documento que manda.

**Redacción**
- **Sin cifras en las páginas,** salvo que sean absolutamente necesarias. Las cifras del sector van en un futuro blog, citadas con su fuente. Refuerza la regla 6.
- **Sin fechas ni plazos** de normas o proyectos. La urgencia se transmite con un mensaje general.
- **Sin promesas de cumplimiento** ("cumples el EUDR", "cumples la norma").
- **Lo que se negocia con un cliente** se describe de forma general, para cualquier empresa del sector. Refuerza la regla 7.
- **Publicar o reservar:** se publica lo que ayuda al cliente a decidir si le conviene conversar y no le ahorra trabajo a un competidor. Se reservan la arquitectura, los proveedores y modelos de hardware, los precios, el plan con entregables, los umbrales y los casos con detalle.

**Detonantes por sector** (como mensaje general; ver `objetivos-paginas.md` §4)
- **Energía:** ~~producción diferida por bloqueos; ver cada pozo sin ir al campo~~. *Corregido (2026-12-13 y 2026-12-26):* los campos tienen personal en turnos y telemetría, así que el problema no es ver la operación sino integrar lo que ya se mide. Mensaje: "Tenemos los datos, pero la decisión sigue llegando tarde". Detalle en `objetivos-paginas.md` §4.
- **Agroindustria:** las exigencias de origen y trazabilidad de los compradores europeos, las certificaciones (Fairtrade, Rainforest Alliance, GlobalG.A.P.) y el registro ICA del Hass. Va **en una sola página**; el aguacate Hass no está en el EUDR. *Cultivos (2026-12-26):* la página nombra café, cacao y palma (los que cubre la norma europea de deforestación) y frutas de exportación como aguacate, banano o mango (registro de predio exportador ante el ICA y GlobalG.A.P.); la experiencia que se afirma sigue siendo solo cacao y aguacate.
- **Avicultura:** calor, liquidación de la integradora, bioseguridad del ICA.
- **Agricultura protegida:** costo de la mano de obra, clima y enfermedades.
- **Salud:** pacientes que no vuelven e información dispersa.

**Salud como quinto sector**
- Se agrega `/sectores/salud`, para consultorios médicos y odontológicos. Titular: *De la consulta aislada al acompañamiento continuo, dentro y fuera del consultorio*.
- La página se construye en un paso aparte, con su propia aprobación. LATCON está en capacidad de ofrecer la app nativa para el paciente.
- **Construida el 2026-12-26.** El alcance se amplía a clínicas pequeñas e IPS, y la página entra al menú de sectores como el quinto. La app del paciente se nombra como "la app de tu consultorio, con tu marca": es una capacidad general de LATCON, sin detalles de ninguna negociación.
- Límites de la página:
  - **Teleorientación, no diagnóstico.** Orienta al paciente dentro de lo que permite la Resolución 1644 de 2026: no diagnostica ni recomienda tratamientos.
  - **El profesional define los criterios** y el paciente sabe que hay IA.
  - **El paciente activa** cada fuente de datos y cada tipo de aviso.
  - **WhatsApp es una opción** según el cliente, no el canal principal, y nunca lleva información clínica.

**Otros**
- **Franja de tecnologías:** salen ESP32, Arduino y Raspberry Pi, porque revelan el hardware. Quedan AWS, Python, Android, iOS y DJI. Con cinco nombres, `FranjaLogos` los repite dentro de cada mitad del carrusel para que no quede un hueco.
- **Energía:** el ajuste automático de los equipos a su punto óptimo no se destaca. Los variadores ya lo traen y no es un dolor documentado del sector.
- **Nombre del sector:** se mantiene "Agricultura protegida", que es como lo nombran Agrosavia y la academia. "Agricultura de precisión" se busca para campo abierto, cursos y drones.
  - *Propuesto, por confirmar en la revisión del texto:* título SEO "Agricultura protegida: clima, riego y sanidad en invernaderos" y la palabra "invernadero" en el cuerpo.

## Consecuencias
- **Número de páginas.** El sitio pasa de 14 a 15 cuando se publique salud. La cuenta del ADR 0008 cambia.
- **Documentos.** `contenido-sitio.md` y `recomendaciones-sitio.md` llevan una nota que remite a `objetivos-paginas.md`, y `product-marketing.md` registra quién decide.
- **Revisión del texto.** Las páginas se revisan contra `objetivos-paginas.md` (§8) en un paso aparte. Este ADR no cambia el texto, salvo la franja de tecnologías.
- **Lo que queda pendiente:**
  - **Lógica de costos y piloto:** ~~decisión abierta de la dirección~~. *Cerrado el 2026-12-26:* sexta pregunta "¿Cuánto cuesta y cómo empezamos?" en los cuatro frentes y en drones. Dice de qué depende el valor (fuentes, sedes, usuarios y desarrollo a la medida; en drones, área, cultivo, frecuencia de vuelo y lo que incluye), sin cifras. No hay piloto con nombre: el diagnóstico es gratuito y la primera etapa tiene alcance, entregables y valor definidos.
  - **Blog:** fuera del sitio por ahora.

## Cambios posteriores

- **2026-12-13 · Detonante de energía.** Pasa de la producción diferida por bloqueos ("ver cada pozo sin ir al campo") a la integración de los datos que ya existen: los campos tienen personal en turnos y telemetría, así que el problema no es ver la operación sino integrar lo que ya se mide y anticipar la falla. La fila de energía del §4 de [objetivos-paginas.md](../objetivos-paginas.md) ya lo recoge. La página `/sectores/energia-petroleo-gas` se queda como está: su texto ya dice esto.
- **2026-12-13 · Revisión del texto contra los objetivos.** Se revisaron las 14 páginas cambio por cambio con la dirección:
  - **Agroindustria:** el detonante pasa a la información que se consolida tarde, el plan de labores y el comprador que pregunta de dónde viene el lote.
  - **Avicultura:** se reenfoca en la automatización del galpón (ambiente, alimento, agua, pesaje y mortalidad) y cubre engorde y postura. La dirección confirmó qué automatizaciones hace LATCON. *2026-12-26:* el hero lleva un collage de engorde y postura (pollitos al inicio del lote con lámpara de calor, bebederos y comederos; gallinas de postura en la tolva; bandeja de huevos; fotos de Unsplash). Aves activas, sin aves echadas ni jaulas. El menú usa la foto de los pollitos.
  - **Agricultura protegida:** el detonante pasa a las variables que los sentidos no perciben, incluida la conductividad eléctrica y el pH del riego, y a la venta anticipada de la cosecha. Se dice "invernadero" en las frases generales.
  - **Google:** los títulos de avicultura y agricultura protegida usan lo que la gente busca en Colombia ("galpones automatizados", "invernaderos automatizados en Colombia"). *2026-12-26:* los títulos se acortan a 60 caracteres o menos, con " — Latcon" incluido, y las descripciones a 155 o menos, para que Google no los corte. Salen "en Colombia", "y gestión del lote", "con datos", "agentes de" y "y clínicas"; el término que se busca queda en cada título.
  - **Automatización:** queda en el frente Seguimiento y control, sin crear un frente nuevo.
  - **Lecciones, ya en el §2 y el §8 de objetivos-paginas.md:** solo se nombran actividades que LATCON hace; los detonantes se validan con alguien de la operación; cada sector con voz propia.

## Fuentes principales
Consultadas el 2026-12-13.

**Compra B2B y Colombia**
- Gartner, compradores que prefieren no hablar con un vendedor (2026): https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Forrester, comité de compra (2024): https://www.forrester.com/press-newsroom/forrester-the-state-of-business-buying-2024/
- CEB/HBR, la venta por consenso: https://hbr.org/2015/03/making-the-consensus-sale
- Barreras de las mipymes colombianas (encuesta a 3.708 directivos): http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S1657-62762024000200128
- ANDI, Encuesta de Transformación Digital: https://www.andi.com.co/Uploads/Encuesta%20Transformaci%C3%B3n%20Digital%20ANDI.pdf

**Energía**
- Campetrol, producción diferida por orden público (2025): https://campetrol.org/inicio/archivos-comunicados/la-produccion-diferida-de-petroleo-por-orden-publico-acumula-mas-de-26-millones-de-barriles-impactando-la-economia-del-pais-en-722-mil-millones-pesos.html
- Fallas de BES y alertas tempranas (Al-Ballam, 2022): https://www.lidsen.com/journals/jept/jept-04-04-036
- Vida útil y causas de falla de BES (Energies, 2025): https://www.mdpi.com/1996-1073/18/15/3943
- Automatización del levantamiento artificial (JPT): https://jpt.spe.org/maximizing-every-barrel-artificial-lift-embraces-automation

**Agroindustria**
- EUDR, resumen y texto consolidado: https://eur-lex.europa.eu/EN/legal-content/summary/fighting-deforestation-and-forest-degradation.html
- Fairtrade, plazo de georreferenciación de socios: https://www.fairtrade.net/en/fairtrade-extends-timeline-for-cooperatives-to-complete-geolocation-data-collection.html
- Fairtrade y el EUDR: https://www.fairtrade.net/en/get-involved/news/heres-how-fairtrade-is-supporting-farmers-and-businesses-eudr.html
- Encuesta EUDR a organizaciones de cacao en Colombia (Solidaridad): https://solidaridadlatam.org/publications/encuesta-eudr-cacao/
- FNC y el EUDR: https://federaciondecafeteros.org/eudr-pacto-verde-europeo/

**Avicultura y agricultura protegida**
- Modelos de integración avícola (Fenavi): https://fenavi.org/wp-content/uploads/2023/09/Documento-Avicola-31-Modelos-integracion-avicola-digital.pdf
- Granja biosegura, Resolución ICA 3652 de 2014: https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_ica_3652_2014.htm
- Agricultura protegida (Agrosavia): https://www.agrosavia.co/noticias/agricultura-protegida-como-sistema-inteligente-para-el-futuro-rural-de-colombia
- Ceniflores, automatización en floricultura: https://asocolflores.org/ceniflores-socializo-los-resultados-de-la-vigilancia-tecnologica-en-automatizacion-para-la-floricultura-colombiana/

**Salud**
- Resolución 1644 de 2026, telesalud: https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No%201644%20de%202026.pdf
- Resolución 948 de 2026, RIPS: https://www.minsalud.gov.co/Normatividad_Nuevo/Resolucion%20No%2000948%20de%202026.pdf
- Ley 1581 de 2012: http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html
- Software como dispositivo médico (INVIMA): https://www.invima.gov.co/productos-vigilados/dispositivos-medicos/preguntas-frecuentes-dispositivos
- Consentimiento en WhatsApp Business: https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in

**Competencia** (qué publican y qué reservan)
- https://dataknow.io/industrias-casos-de-exito/
- https://customcontrol.com.co/casos-de-exito/
- https://ubidots.com/
- https://raizul.co/
- https://www.softwaredentalink.com/co
