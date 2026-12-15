# Especificación de la landing

Issue [#16](https://github.com/finances-com/lading-finances/issues/16). Rol: 01 Analyst. Fecha: 14 dic 2026. Actualización del mismo día: tuteo (Emilio) y App Router (Guardian).

Este documento cierra **qué cuenta la landing, en qué orden, para quién y qué tiene que poder citar un buscador o un asistente**. La intención del copy está aquí. El texto final lo pule UX/UI en `messages/es.json`. Esta spec no edita ese archivo, ni `app/`, ni `styles/`.

## Fuentes

| Fuente | Qué se usa |
|---|---|
| `docs/design/product-brief.md` en `finances-com/app-finances` (10 dic 2026) | Qué es el producto, para quién, tono, límites de promesa |
| PR [#11](https://github.com/finances-com/lading-finances/pull/11) (`docs/design/landing-outline.md`, `messages/es.json`) | Orden de secciones, claves y copy provisional |
| PR [#7](https://github.com/finances-com/lading-finances/pull/7) (`docs/seo-geo-checklist.md`) | Superficies técnicas de SEO/GEO que el contenido tiene que alimentar |
| Marca elegida por Emilio (14 dic 2026) | Tagline como eje de tono. Paleta y tipografía no se especifican aquí |
| Skills en `origin/chore/13-design-skills` (solo lectura) | Calidad del mensaje: patrón de landing, claridad, copy sin plantilla |

La marca visual vive en `docs/design/brand.md` y `styles/tokens.css` cuando el Creative Director los entregue. Si esa marca y esta spec chocan en paleta o tipografía, gana la marca. En el **texto público**, gana este documento más lo que Emilio responda en las preguntas abiertas.

## Objetivo

Conseguir que una persona en Guatemala, desde el celular, entienda en el primer pantallazo qué es el producto, qué puede hacer, qué no es, y cómo entrar a la app privada.

La landing es **pública e indexable**. La app es **privada**. Esta página no muestra movimientos, límites ni metas de nadie.

Objetivo de negocio que sí se puede afirmar hoy: explicar el producto y ofrecer un único siguiente paso, **Entrar**, hacia la URL de la app que salga de configuración. No se afirma alta abierta, lista de espera ni cobro: Emilio no lo ha definido.

## Público

Persona en **Guatemala** que quiere ordenar su dinero **desde el celular**, sin hoja de cálculo y sin ser experta en finanzas.

El brief acota la audiencia interna a jóvenes y adultos jóvenes (aprox. 18–35). Publicar esa edad en la página es una pregunta abierta: puede dejar afuera a quien sí usaría la app. Hasta que Emilio lo confirme, el copy público dice «para una persona», no el rango de edad.

Uso previsto de la landing: pulgar, pantalla angosta, lectura en poco tiempo. Cada sección cabe en una idea. El cuerpo se lee a 16px o más; eso lo verifica UX/UI, no este archivo.

No es el público: equipos, familias con cuenta compartida, contadores de un negocio, gente que busca un banco, una billetera, una inversión o cripto.

## Propuesta de valor

**Control claro del propio dinero, en calma.** La persona registra lo que gasta y lo que entra, ve el mes, pone un tope por categoría y sigue una meta de ahorro. La app informa. No regaña. No mueve plata.

Lo que el producto hace, y la landing puede decir:

1. Registrar gastos e ingresos, con una cuenta que es una **etiqueta** (efectivo, banco o tarjeta) y una categoría.
2. Poner límites por categoría, con aviso al **80, 90 y 100 %**.
3. Seguir metas de ahorro, con avance. Se puede alentar el progreso. No hay rendimiento ni inversión.
4. Guardar facturas y garantías para encontrarlas y ver las que están por vencer.

Lo que la landing no dice, porque el brief no lo ofrece o porque sería una promesa nueva:

- Banco, transferencia, SPEI, ACH, billetera, crédito, inversión, cripto.
- Conexión o sincronización con un banco de Guatemala o de otro país.
- Cuenta compartida, familia o multiusuario.
- App nativa en App Store o Play Store. Hoy el uso de celular es la web.
- Precio, prueba, «gratis», planes.
- Cifras de usuarios, testimonios, notas de tienda, socios, certificaciones (ISO, PCI, «grado bancario»), SLA.
- Fecha de lanzamiento.
- Que los números sustituyen a un contador, un banco o una declaración de impuestos.

Recurrentes, reportes (mes y comparación mes a mes) y avisos por correo existen en la arquitectura de la app y **no** están en las cuatro capacidades del brief. No entran a la landing hasta que Emilio lo pida. Ver preguntas abiertas.

## Tono

Eje, ya elegido: **«Tu dinero, claro y en calma.»**

Esa frase es la voz. No es la definición citable y no reemplaza al `h1`. Se muestra **una vez en el hero**, como línea de tono junto al título factual. Una segunda aparición solo en el footer, como firma, si Emilio confirma la pregunta 2. No se repite en features, en el CTA ni en el title de SEO: ahí hace falta la frase que un buscador puede citar.

El brief (10 dic 2026) pedía voseo. Emilio lo sustituyó: la marca le habla al usuario de **tú**, con tono fintech profesional. El copy público y esta guía usan tuteo. No queda voseo (`vos`, `registrás`, `entrá`, `llevás`, `sos`). El PR #11 está en voseo: UX/UI lo pasa a tú en `messages/es.json` y en el outline si lo repite.

El resto del tono sale del brief, con ese ajuste de tratamiento:

- Español **es-GT**, tuteo, frases cortas.
- En metas se puede alentar. En gastos y límites se informa, no se juzga.
- El número concreto va cuando es real (80, 90, 100). No se inventan otros.
- Sin signos de exclamación. Sin emojis. Sin «nuevo», «pro», «beta» ni insignias.
- Sin palabras de plantilla: potenciar, desbloquear, seamless, mágico, revolucionar, «el futuro de tus finanzas», «simple, seguro y rápido», «impulsado por IA».
- Cada sección dice algo que solo este producto puede decir. Si el encabezado serviría igual para un banco o para una plantilla SaaS, no cumple.

Glosario (no variar por estilo):

| Concepto | Cómo se dice |
|---|---|
| Producto en uso, detrás del login | la app |
| Esta página | la landing, o «esta página» |
| Cuenta dentro de la app | etiqueta (efectivo, banco o tarjeta), no cuenta bancaria |
| Tope de gasto | límite por categoría |
| Ahorro con avance | meta |
| Entrar a la app | Entrar |

## Nombre y marca en el copy

Hechos, no decisiones de este documento:

- Logo: concepto A, «Órbita».
- Paleta: Noche lila, acento `#A5B4FC` sobre `#0E0F14`.
- Tipografía: Manrope + IBM Plex Mono.
- Tagline: «Tu dinero, claro y en calma.»
- El nombre de producto **«finances» es provisional**.

«Órbita» es el nombre del **concepto de logo**, no el nombre público del producto, hasta que Emilio lo diga. `common.productName` sigue siendo un placeholder sustituible («App de finanzas personales» en el PR #11). El header muestra ese texto, no un logo dibujado en el JSON.

El copy no describe colores ni tipografía. No nombra a Emilio ni a ninguna persona del equipo.

El color del CTA primario (off-white o lila) es decisión de marca de Emilio y sigue **pendiente**. Esta spec no elige uno ni cambia el otro. El texto del botón sigue siendo «Entrar a la app».

## Secciones en orden

Se mantiene el orden del PR #11. En celular, el pulgar ve primero qué es, después qué hace, después cómo se usa, después la verdad sobre el precio, después las preguntas, y al final un solo cierre.

Patrón de landing (UI UX Pro Max, `data/landing.csv`): base **Hero + Features + CTA**, con «cómo funciona» como mecanismo y FAQ para GEO. No se usan los patrones de testimonios, tabla comparativa, tarjetas de planes, tienda de apps ni lista de espera: no hay citas verificadas, ni competidores que comparar, ni precio, ni binarios nativos, ni espera confirmada. Un solo CTA primario. El secundario del hero solo baja a cómo funciona.

| # | Bloque | `id` | Para qué existe | Mensaje propio |
|---|---|---|---|---|
| 0 | Barra `header` + `nav` | — | Orientar y ofrecer Entrar | Nombre placeholder + anclas. Sin `h1` |
| 1 | Hero | — | Responder qué es, en una frase citable | App privada, una persona, celular, Guatemala, no es un banco |
| 2 | Features | `features` | Mostrar las cuatro capacidades y el límite del producto | Qué puedes hacer, y qué no es |
| 3 | Cómo funciona | `how-it-works` | Bajar la promesa a tres pasos reales | Primero se entra; los números no están en esta página |
| 4 | Precio | `pricing` | No mentir sobre la tarifa | No hay precio publicado |
| 5 | FAQ | `faq` | Responder lo que la gente preguntaría | Misma redacción visible y en `FAQPage` |
| 6 | CTA | `cta` | Un solo siguiente paso | Entrar. La app es privada |
| 7 | Footer | — | Cierre legal y firma | Borradores de privacidad y términos |

Rutas públicas, en inglés: `/`, `/privacy`, `/terms`, como páginas del App Router (`app/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`). Las anclas no son URLs del sitemap. El detalle de archivos está en «Implementación».

Landmarks: `header`, `nav`, `main`, `footer`. Un enlace «Saltar al contenido» al inicio de `main`. Un solo `h1` por página. `h2` de sección, `h3` de ítem, paso o pregunta. Sin salto a `h4`.

### Hero

Objetivo: que alguien, o un asistente, pueda citar la página sin abrir otra sección.

**Frase citable** (el `h1` más la primera oración del lead tienen que poder resumirse así; UX/UI pule la redacción, no los hechos):

> App privada de finanzas personales para una persona: registras gastos e ingresos, pones límites por categoría y sigues metas de ahorro desde el celular, en Guatemala. No es un banco.

Intención:

- `h1`: hecho, no eslogan. Quién y dónde. Ejemplo de intención, no copy cerrado: «Finanzas personales para una persona, desde el celular».
- Línea de tono, visible, distinta del `h1`: «Tu dinero, claro y en calma.»
- Lead: la frase citable, más facturas y garantías en una segunda oración, y el corte «no es una hoja de cálculo» si no entró en la primera.
- Acción primaria: Entrar a la app.
- Acción secundaria: bajar a `#how-it-works`. No compite en peso con Entrar.

SEO/GEO: el title y la meta description de `/` salen de esta misma respuesta (ver más abajo). El tagline no ocupa el `<title>`: ahí va la consulta («finanzas personales», Guatemala, celular).

### Features

Objetivo: probar la promesa con cuatro comportamientos, no con adjetivos.

Mensaje: «Cuatro cosas del día a día, sin Excel.» Cada `h3` nombra la capacidad; el párrafo dice qué hace la persona y qué hace la app.

| Ítem | Intención del párrafo |
|---|---|
| Gastos e ingresos | Registrar el movimiento con etiqueta y categoría. El mes se lee: ingresos, gastos y balance |
| Límites | Hay un tope. Aviso al 80, 90 y 100 %. Informa cuánto llevas. No regaña |
| Metas | Hay una meta y un avance. Se puede alentar. No promete rendimiento ni invierte |
| Facturas y garantías | Se guardan para encontrarlas y ver las que vencen. Sin calendario interno (no decir «30, 7 y 1 día»: es un detalle de job, no una promesa de la página) |
| Qué no es | Banco, Excel, inversión, cripto, y no se conecta sola al banco |

SEO/GEO: estas cuatro frases son el cuerpo que sostiene la definición del hero. «Qué no es» evita que un asistente confunda el producto con un banco o con una app de inversión.

### Cómo funciona

Objetivo: decir el mecanismo real de una app privada, en tres pasos.

1. **Entra.** Hace falta iniciar sesión. Esta página no lista movimientos.
2. **Registra el primer movimiento.** Hace falta al menos una etiqueta y una categoría. Sin eso no se guarda un gasto o un ingreso.
3. **Pon un límite o una meta.** El uso es diario, en el celular. Los montos salen en la moneda del perfil.

No hardcodear «Q» ni «GTQ» en el JSX. Si el copy dice quetzales, es como práctica en Guatemala, y aclara que la moneda sale del perfil.

SEO/GEO: responde «cómo empiezo» y «dónde están mis datos».

### Precio

Objetivo: una respuesta citable a «¿cuánto cuesta?» sin inventar una tarifa.

Mensaje: en esta página **no hay un precio publicado**. No hay planes, prueba ni «gratis». Entrar no implica un cobro descrito aquí. Cuando exista un precio, esta sección lo dice.

Hasta esa decisión, la sección existe y es honesta. No se esconde el `h2`. No se dibujan tres tarjetas vacías.

SEO/GEO: la misma frase alimenta `faq.priceAnswer` y, si más adelante hay precio, un `Offer` en JSON-LD. Hoy **no** se publica `Offer` con precio `0`: eso afirmaría que es gratis.

### FAQ

Objetivo: las preguntas que una persona le haría a un buscador o a un asistente, con la misma redacción que el `FAQPage`.

El `h3` visible y `name` del JSON-LD son el mismo texto. La respuesta visible y `acceptedAnswer.text` son el mismo texto. Nada de una versión «para Google» distinta de la página.

### CTA

Objetivo: cerrar con un paso, no con otro discurso.

Mensaje: «Entra para ver tus números.» Los gastos no se listan en esta página. Un botón, la misma acción que el hero y que `nav.enter`. Sin lista de espera ni alta pública, hasta que Emilio cambie la pregunta 4.

El relleno del botón (off-white o lila sobre Noche lila) queda pendiente de Emilio. No es una decisión de copy.

### Footer

Objetivo: sitio, año y aviso de que los legales son borrador.

Copyright `© {year} {productName}`. Firma: el tagline, si Emilio confirma que va también aquí; si no, una línea factual corta («App privada de finanzas personales para una persona. Guatemala.»), no las dos. Nota: privacidad y términos son borradores, no políticas vigentes.

### Privacidad y términos

Objetivo: tener URL pública y decir, en voz alta, que **son borradores**.

Un `h1` por página. Un banner de borrador antes del `h1` o justo debajo; no reemplaza el `h1`. Apartados en `h2`.

Hechos que el borrador puede decir, porque salen del producto:

- La landing es pública. Los movimientos viven detrás del inicio de sesión.
- La persona puede registrar etiquetas, categorías, movimientos, límites, metas, facturas, garantías y perfil (moneda, zona horaria).
- Hay un proveedor de identidad. No se lo nombra hasta que Emilio lo autorice.
- Hace falta hosting, identidad y base de datos. La lista de encargados está por completar.
- No se afirma «nunca vendemos tus datos», ni PCI, ni ISO, ni un plazo legal no revisado para Guatemala.
- No hay correo de contacto publicado hasta que exista una bandeja real.
- Los totales dependen de lo registrado. No sustituyen a un contador, un banco o una declaración fiscal.
- No hay SLA ni plan de precios descritos.

El nombre legal, el domicilio, la fecha de actualización y el canal de contacto quedan en «por completar». El banner no nombra a una persona del equipo.

Estas páginas **no** se presentan como política ni contrato vigente. `seo.privacyDescription` y `seo.termsDescription` lo dicen.

## CTA

| Lugar | Acción | Destino |
|---|---|---|
| `nav.enter`, `hero.primaryAction`, `cta.action` | Entrar a la app | URL de la app, desde `config/site.ts` / `lib/env.ts`. No hardcodear el origen en JSON ni en JSX |
| `hero.secondaryAction` | Ver cómo funciona | `#how-it-works` |
| Nav de secciones | Anclas | `#features`, `#how-it-works`, `#pricing`, `#faq` |
| Footer | Privacidad, términos | `/privacy`, `/terms` |

Una sola acción primaria en toda la home. El enlace de la barra es la misma acción, con menos peso visual que el botón del hero. Eso lo resuelve UX/UI; aquí solo se fija que no haya un segundo destino (espera, demo, tienda, WhatsApp).

## Preguntas frecuentes

Conjunto que esta spec considera cerrado **en intención**. UX/UI puede acortar la frase si no cambia el hecho. La edad en «¿Para quién es?» queda pendiente (pregunta 6).

| Pregunta | Qué tiene que responder | Por qué está |
|---|---|---|
| ¿Qué es esta app? | App privada de finanzas personales para una persona. Gastos e ingresos, límites, metas, facturas y garantías. Celular, español de Guatemala | Definición |
| ¿Para quién es? | Para una persona que quiere ordenar su dinero sin hojas de cálculo y sin ser experta. No es para una familia ni para un negocio. El rango 18–35 solo si Emilio lo confirma | Audiencia |
| ¿Es un banco? | No. No abre cuentas bancarias, no mueve dinero, no es una billetera. Registra lo que la persona anota | Desambiguación |
| ¿Se conecta a mi banco de Guatemala? | No. Las cuentas son etiquetas. No hay sincronización automática | Objeción real |
| ¿Me regaña si me paso del límite? | No. Avisa al 80, 90 y 100 % e informa cuánto llevas | Tono del brief; el PR #11 no la tenía |
| ¿Tengo que saber de finanzas? | No. Sirve para registrar y ver el mes, no para asesorar | Audiencia del brief; el PR #11 no la tenía |
| ¿En qué moneda están los montos? | En la moneda del perfil. En Guatemala, en la práctica, quetzales. El símbolo no va fijo en el código de la página | Brief |
| ¿Cuánto cuesta? | No hay un precio publicado. No hay planes ni «gratis» en este sitio | Honestidad |
| ¿Mis datos se ven en esta página? | No. La landing es pública. La app pide iniciar sesión. El aviso de privacidad es un borrador | Privacidad |
| ¿Hay app en la tienda del celular? | Está pensada para el navegador del celular. Esta página no afirma una app nativa | Expectativa |
| ¿La puedo usar con mi pareja o mi familia? | No. Es para una persona. No hay cuentas compartidas | Alcance |
| ¿Sirve para invertir o para cripto? | No. No cotiza activos ni ejecuta órdenes | Desambiguación |

Doce preguntas. El PR #11 tenía diez. Las dos nuevas no agregan capacidades: dicen en voz alta el tono y la audiencia que el brief ya fijó. Las respuestas van en tuteo, igual que el resto del copy.

## Implementación (Next.js App Router)

La landing se construye con el **App Router** de Next.js. El contrato de archivos es este. No hay directorio `pages/` ni rutas `pages/privacy` o `pages/terms`.

| URL | Archivo | Metadata |
|---|---|---|
| `/` | `app/page.tsx` | `metadata` o `generateMetadata` en esta página, o la base en el layout |
| `/privacy` | `app/privacy/page.tsx` | `generateMetadata` (o `metadata`) con `seo.privacyTitle` y `seo.privacyDescription` |
| `/terms` | `app/terms/page.tsx` | `generateMetadata` (o `metadata`) con `seo.termsTitle` y `seo.termsDescription` |

`app/layout.tsx` es el layout raíz. Ahí vive `<html lang="es-GT">`. Exporta `metadata` o `generateMetadata` de la Metadata API de Next.js (`import type { Metadata } from "next"`). Title, description, canonical, Open Graph y Twitter salen de `config/site.ts`, que lee `lib/env.ts` (Zod). No hay dominio escrito en el layout ni en el JSX. Sin `noindex`.

Rastreo y datos estructurados, también por App Router:

- `app/sitemap.ts` exporta el sitemap (`MetadataRoute.Sitemap`). Solo `/`, `/privacy` y `/terms`. Sin anclas.
- `app/robots.ts` permite `/` y apunta al sitemap. No copia el `noindex` de la app de producto.
- JSON-LD (`Organization`, `WebSite`, `FAQPage`, `SoftwareApplication` o `WebApplication`) es un componente tipado de React, renderizado desde `app/layout.tsx` o desde `app/page.tsx`. `FAQPage` solo en la home. No es un string suelto ni un archivo de Pages Router.
- `public/llms.txt` es el archivo estático. Su texto sale de `seo.llmsTxt` o de `config/site.ts`, no de un párrafo pegado en el layout.

Las anclas (`#features`, `#how-it-works`, `#pricing`, `#faq`, `#cta`) viven en `app/page.tsx`. No son rutas.

## SEO y GEO

### Consultas que la página tiene que poder responder

No es una lista para repetir en el JSX. Es el conjunto de intenciones que title, description, hero, features y FAQ cubren juntos.

Consultas de buscador:

- finanzas personales Guatemala
- app para controlar gastos en el celular
- presupuesto por categoría
- metas de ahorro sin invertir
- llevar mis gastos sin Excel
- app de gastos en quetzales
- alternativa a una hoja de cálculo para gastos personales

Preguntas a un asistente (el FAQ y el hero las responden con un hecho, no con un eslogan):

- ¿Qué app puedo usar para llevar mis gastos en Guatemala?
- ¿Cómo pongo un límite de gasto por categoría?
- ¿Hay una app de finanzas personales que no se conecte al banco?
- ¿Esto es un banco o una billetera?
- ¿Cuánto cuesta?
- ¿Mis movimientos aparecen en la página pública?
- ¿Puedo usarla con mi familia?
- ¿Sirve para invertir?

El title de `/` incluye «finanzas personales» y «Guatemala». La description es la frase citable del hero, en menos de ~160 caracteres cuando UX/UI la cierre, más «No es un banco» si cabe. Sin el tagline en el title.

`html lang="es-GT"` en `app/layout.tsx`. Sin `noindex`. Canonical, Open Graph y Twitter salen de `generateMetadata` / `metadata`, alimentados por `config/site.ts` / `lib/env.ts`, no de un dominio escrito en el componente. El dominio concreto es pregunta abierta; el mecanismo no.

### JSON-LD

Componente tipado en el árbol de `app/`, no un string suelto. Sin datos personales ni secretos.

| Tipo | Contenido que esta spec exige |
|---|---|
| `WebSite` | `url` canónica desde env. Nombre = `common.productName` (placeholder hasta el nombre final) |
| `Organization` | Nombre público placeholder. Nombre legal solo cuando deje de ser «por completar». Sin domicilio inventado |
| `SoftwareApplication` o `WebApplication` | Categoría de finanzas personales, aplicación web, `operatingSystem` web. Descripción = frase citable. **Sin `offers`** mientras no haya precio. No declarar `price: 0` |
| `FAQPage` | Las doce preguntas de la tabla, texto idéntico al visible en `#faq` |

`/privacy` y `/terms` no entran al `FAQPage`.

### `llms.txt`

`public/llms.txt` describe el producto para un agente. El texto vive en mensajes o config (`seo.llmsTxt` en el PR #11), no en un párrafo suelto de `app/layout.tsx`. Tiene que decir, en este orden:

1. Qué es: la frase citable.
2. Para quién: una persona en Guatemala, uso diario en el celular, textos es-GT, sin exigir experiencia financiera. Sin rango de edad salvo confirmación.
3. Qué hace: las cuatro capacidades, con los avisos 80, 90 y 100 %.
4. Qué no hace: banco, Excel, inversión, cripto, sincronización bancaria, multiusuario, app de tienda no afirmada.
5. Dinero: moneda del perfil; en Guatemala, en la práctica, quetzales.
6. Precio: no hay precio publicado en esta página.
7. Acceso: la app exige inicio de sesión; esta landing es pública e indexable y no muestra movimientos.
8. Rutas: `/`, `/privacy`, `/terms`. Las dos últimas son borradores, no política ni contrato vigente.
9. Voz: el tagline, como frase de marca, no como lista de funciones.

No incluye: el nombre de una persona del equipo, el estado interno de la paleta o del logo, «Órbita» como si ya fuera el nombre del producto, métricas, testimonios, «gratis», ni el proveedor de identidad.

El `llms.txt` del PR #11 dice que paleta y logo aún no están elegidos. Eso ya no es cierto, y además es proceso interno. Sale.

### Sitemap y robots

`app/sitemap.ts`: `/`, `/privacy`, `/terms`. Sin anclas.

`app/robots.ts`: permite `/` y señala el sitemap. Esta landing no copia el `noindex` de la app. No hay equivalentes en `pages/`.

### Semántica que el copy tiene que respetar

- Textos visibles solo desde `messages/es.json`. Claves `<seccion>.<elemento>`, listas con nombre (`faq.bankQuestion`), comunes en `common.*`.
- Un `h1` por página. El del home es `hero.title`.
- Enlaces con texto que se entiende solo («Entrar a la app», «Privacidad»), no «clic aquí».
- Preguntas del FAQ en `h3`, mismo string que el JSON-LD.

Rendimiento, imágenes y Core Web Vitals los verifica el PR que implemente la página (`docs/seo-geo-checklist.md`). Esta spec no pide librerías nuevas. Si el hero lleva una vista del producto, los montos de ejemplo son verosímiles y **no** son testimonios ni métricas de clientes. No hace falta una imagen para cumplir el mensaje.

## Criterios de aceptación

Comprobables leyendo `messages/es.json` cuando UX/UI lo actualice, y el HTML cuando Developer conecte las claves. Formato Dado / Cuando / Entonces.

1. **Frase citable.** Dado `/` en un celular, cuando se lee el hero sin hacer scroll, entonces se entiende que es una app privada de finanzas personales para una persona, en Guatemala, desde el celular, y que no es un banco.
2. **Tagline.** Dado el hero, cuando se lee el tono, entonces «Tu dinero, claro y en calma.» aparece una vez, separado del `h1`, y el `h1` no es solo el tagline.
3. **Un hecho por sección.** Dado el `h2` y la primera frase de features, cómo funciona, precio, FAQ y CTA, cuando se leen solos, entonces se sabe para qué está esa sección y la frase no serviría igual en un banco, en una app de cripto o en una plantilla genérica.
4. **Cuatro capacidades.** Dado features, cuando se listan los ítems, entonces están gastos e ingresos, límites (80, 90 y 100 %), metas y facturas/garantías, más un bloque de qué no es. No aparece un quinto módulo no aprobado.
5. **Sin promesas inventadas.** Dado cualquier texto público, cuando afirma un precio, un «gratis», un número de usuarios, un testimonio, una tienda de apps, una sincronización bancaria o una certificación, entonces ese dato no está, porque Emilio no lo confirmó.
6. **Precio honesto.** Dado `#pricing` y la pregunta «¿Cuánto cuesta?», cuando se leen, entonces ambos dicen que no hay precio publicado y ninguno nombra a una persona del equipo.
7. **FAQ = JSON-LD.** Dado el `FAQPage`, cuando se compara con `#faq`, entonces hay las mismas preguntas y las mismas respuestas, en el mismo orden, incluyendo «¿Me regaña si me paso del límite?» y «¿Tengo que saber de finanzas?».
8. **CTA único.** Dado hero, barra y cierre, cuando se sigue la acción primaria, entonces las tres van a la URL de la app definida en configuración, y no hay un segundo destino de espera, demo o tienda.
9. **Legales en borrador.** Dado `/privacy` y `/terms`, cuando se lee el banner y la meta description, entonces dicen que no son política ni contrato vigente, y no hay correo, domicilio ni nombre legal inventados.
10. **Idioma.** Dado un texto visible, cuando se lee, entonces está en es-GT con tuteo (tú), sin voseo, sin exclamaciones y sin emoji.
11. **Indexable.** Dado el HTML de `/`, cuando se revisan `app/robots.ts` y la Metadata API, entonces no hay `noindex`, `lang` es `es-GT` en `app/layout.tsx`, y title/description salen de `generateMetadata` o `metadata` vía configuración, no de un literal en el layout.
12. **llms.txt.** Dado `public/llms.txt`, cuando se lee, entonces cubre los nueve puntos de esta spec y no dice que la paleta o el logo siguen sin elegir.
13. **App Router.** Dado el repo de la landing, cuando se buscan las rutas públicas, entonces existen `app/layout.tsx`, `app/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/sitemap.ts` y `app/robots.ts`, el JSON-LD es un componente en `app/`, y no existe un directorio `pages/`.

## Diferencias con el PR #11

El orden hero → features → cómo funciona → precio → FAQ → CTA → footer, y las rutas `/privacy` y `/terms`, **se confirman**. También se confirman las claves por sección, el placeholder de `common.productName`, la ausencia de testimonios y el CTA hacia la app por configuración.

Ajustes que esta spec pide. Los aplica UX/UI en `messages/es.json`; no van en este PR.

| # | PR #11 hoy | Qué cambia |
|---|---|---|
| 1 | Prohíbe eslogan porque la marca no estaba elegida | El tagline ya está elegido. Va en el hero como línea de tono, no como `h1` |
| 2 | `seo.llmsTxt` dice que paleta y logo no están elegidos | Eso se quita. El archivo describe el producto, no el proceso interno |
| 3 | `pricing.body`, `faq.priceAnswer`, `privacy.draftNotice`, `terms.draftNotice` y `terms.liabilityBody` nombran a Emilio | Ningún texto público nombra a una persona. El Guardian ya lo marcó en el PR #11 |
| 4 | Diez preguntas | Se suman «¿Me regaña si me paso del límite?» y «¿Tengo que saber de finanzas?» |
| 5 | `faq.whoAnswer` publica «18 a 35 años» | Pasa a pregunta abierta. Mientras no haya respuesta, el copy público no usa el rango |
| 6 | `footer.tagline` es una línea descriptiva | Si Emilio confirma la firma, esa clave pasa a ser el tagline y no convive con otra frase de tono |
| 7 | El outline dice «sin marca» en el copy | Sigue siendo cierto para nombre, logo y paleta. Deja de ser cierto para el tagline |
| 8 | No define la frase citable como criterio | El hero tiene que poder citarse con la frase de esta spec |
| 9 | No prohíbe un `Offer` a precio 0 | Queda prohibido hasta que haya un precio real |
| 10 | Copy provisional en voseo (`Registrá`, `poné`, `guardá`, `seguí`, `llevás`, `Iniciá`, `Creá`, `Usala`, `tenés`, `vos`, `Sos`) en `messages/es.json` y la guía del outline | Pasa a tuteo: `Registra`, `pon`, `guarda`, `sigue`, `llevas`, `Inicia`, `Crea`, `Úsala`, `tienes`, `tú`, `Eres`. El brief pedía voseo; Emilio decidió tú |

No se pide cambiar el orden de las secciones ni partir precio y FAQ en otra página.

## Fuera de alcance

- Componentes, CSS, `app/`, `styles/`, `messages/es.json` y `public/llms.txt` (UX/UI y Developer).
- Elegir el nombre público, el precio, los planes, el dominio, la herramienta de analítica o el texto legal definitivo.
- Inventar cifras, testimonios, clientes, tarifas o capturas con datos presentados como reales.
- Implementar JSON-LD, sitemap, robots o metadata (issue #8, cuando toque).
- Mostrar recurrentes, reportes o correo hasta que Emilio los incluya.
- Merge a `main`.

## Preguntas abiertas para Emilio

Hasta responder, se implementa lo que esta spec ya fijó: tagline como tono, frase citable en el hero, sin precio, sin edad publicada, sin módulos extra, legales en borrador.

1. **Nombre público.** ¿Qué texto reemplaza a «App de finanzas personales»? «Órbita» queda como concepto de logo, no como nombre, salvo que lo confirmes. «finances» sigue provisional.
2. **Dónde se ve el tagline.** Propuesta: una vez en el hero (además del `h1`) y una vez en el footer, como firma. ¿Confirmas las dos, o solo el hero?
3. **Precio.** ¿Hay tarifa, prueba, «gratis» o planes para mostrar? Si no, la sección Precio se queda en «no hay precio publicado».
4. **Destino de Entrar.** ¿La URL de la app (inicio de sesión) o un formulario de espera? Hoy: la URL de la app, por configuración.
5. **Funciones de más.** ¿La landing menciona recurrentes, reportes del mes o avisos por correo? Hoy no: solo las cuatro capacidades del brief.
6. **Edad en la página.** El brief dice aprox. 18–35. ¿Eso se publica (el PR #11 lo pone en el FAQ) o la página dice solo «para una persona»?
7. **Legales.** Razón social, correo de contacto y domicilio. ¿Se nombra al proveedor de identidad en el aviso?
8. **Dominio** canónico de esta landing, cuando exista. No bloquea el copy; sí bloquea el canonical definitivo.
9. **Analítica.** Sigue sin herramienta elegida. No entra en esta spec.
