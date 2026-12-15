# Marca · Noche lila y Órbita

Fuente de diseño de la landing pública (`lading-finances`). Manda sobre skills (Impeccable, UI UX Pro Max, unslop) y sobre cualquier `DESIGN.md`. Los valores vivos están en [`styles/tokens.css`](../../styles/tokens.css). No hay hex en componentes.

Emilio eligió esta identidad el **14 dic 2026**. No se proponen otras paletas, logos ni tipografías. El nombre de producto sigue siendo provisional (`common.productName` en `messages/es.json`).

Figma (identidad): [UsNi6eaTaA0jfuK0NcCiEA](https://www.figma.com/design/UsNi6eaTaA0jfuK0NcCiEA)

> **Alcance de este documento.** El archivo de Figma no estuvo disponible para inspección en esta sesión (sin MCP de Figma). Los valores **cerrados** salen de la decisión de Emilio. Los **derivados** (superficies, hover, estados, ritmo) los define este sistema para que UX/UI y Developer no inventen. Si Figma trae medidas distintas para el mark Órbita, gana Figma y se actualiza esta guía.

---

## Dirección (unslop)

La landing es modo **Persuade**. El chrome se queda quieto; la riqueza va a uno o dos momentos de contenido.

| Línea | Decisión |
| --- | --- |
| **Producto** | App privada de finanzas personales para una persona en Guatemala, de uso diario en el celular. |
| **Carácter** | Serena, exacta, nocturna. |
| **Mundo** | Noche de escritorio: pantalla apagada alrededor, un instrumento lila encendido sobre los números. No es club, no es nebula, no es banco de mármol. |
| **Momentos** | 1) la cifra en IBM Plex Mono; 2) una vista de producto (libro del día / mes) construida en código, con datos verosímiles. |
| **Firma** | El anillo de Órbita: el mark, y como mucho un aro de foco de 2 px. Nunca orbes, halos ni anillos decorativos de fondo. |

Referencia de nivel: Copilot Money, Monarch, YNAB. Nunca vintage, retro, serif display, grain, ni plantilla “SaaS púrpura”.

---

## Personalidad

Finances (nombre provisional) ordena dinero de **una persona**. La marca se siente como una lámpara de escritorio a las once de la noche: suficiente luz para leer el mes, nada de espectáculo.

- **Serena.** El fondo es noche, no empty-state. El acento lila aparece poco y significa algo (acción, cifra que importa, foco).
- **Exacta.** Los números no “vibran”. Tabular, mono, un formato. Sin badges `New`, sin emojis, sin “AI-powered”.
- **Cercana, no infantil.** Tuteo profesional, frases cortas, sin juzgar el gasto. Sin hype (supercharge, unlock, magia).
- **Tech / fintech.** Geometría limpia, hairlines, superficies en escalón. Cero ornamentación “craft”, cera, papel viejo o art deco.

Si se cambia el nombre del producto, no se cambia esta personalidad.

---

## Tono de voz (es-GT)

Los textos viven en `messages/es.json`. Esta sección no inventa copy; alinea cómo se ve y cómo suena.

Emilio cerró el pronombre el **14 dic 2026**: la marca le habla al usuario de **tú** (tuteo), tono **fintech profesional**. Nada de voseo en copy público ni en esta guía. `lang="es-GT"` se mantiene (locale); el trato es tuteo.

| Sí | No |
| --- | --- |
| Español de Guatemala, tuteo (`registra`, `pon`, `tú`) | Voseo (`registrá`, `poné`, `vos`), vosotros, spanglish de marketing |
| Frases cortas. La primera oración responde la pregunta | Párrafos de pitch |
| Informar el límite; alentar la meta | Regañar el gasto; celebrar con `!` |
| Tagline de marca: **«Tu dinero, claro y en calma.»** | Eslóganes nuevos, claims sin brief |
| Sentence case | `TODO EN MAYÚSCULAS` con tracking |
| Punto solo en párrafos | Punto final en botones, labels, h2 cortos |

Microcopy (ejemplos de trato, no copy final): `Registra el primer movimiento`, `Pon un límite`, `Entra para ver tus números`. El posesivo **tu** del tagline no es voseo.

La tagline es de marca. UX la coloca (p. ej. `hero.tagline` o el primer pulso bajo el `h1`) sin reescribirla y sin usarla como `h1`. El `h1` sigue siendo la promesa de producto (`hero.title`). El copy público en `messages/es.json` ya está en **tú** (en `main` desde #11); esta guía manda el mismo trato.

No interpolar el nombre provisional en un eslogan. No afirmar precio, banco, sync, usuarios, ni nativas de tienda.

---

## Paleta · Noche lila

Una rampa de **tinta nocturna** (neutros apenas fríos, anclados al fondo elegido) y **un** acento. El lila no tiñe las superficies. En chrome, el acento cubre un par de puntos del viewport: CTA o cifra, no ambos gritando.

### Cerrados por Emilio

| Rol | Token | Hex | Uso |
| --- | --- | --- | --- |
| Fondo de página | `--color-background` | `#0E0F14` | Lienzo de la landing y legales |
| Acento | `--color-accent` | `#A5B4FC` | Foco, links, cifra que importa, hairline activa |

### Superficies (derivadas de `#0E0F14`)

Misma familia que el fondo: suben o bajan un escalón de luz. No son “cards glass” ni lavados violeta.

| Rol | Token | Hex | Uso |
| --- | --- | --- | --- |
| Hundido | `--color-surface-sunken` | `#0A0B10` | Inset, pozos, track de FAQ |
| Superficie | `--color-surface` | `#16171F` | Cards, preview de producto |
| Elevada | `--color-surface-raised` | `#1C1D27` | Header sticky, input, fila activa, hover de card |
| Overlay | `--color-surface-overlay` | `#242532` | Menú móvil, popover |

### Texto

Tres roles. No hay una escala de lavandas.

| Rol | Token | Hex | Sobre `#0E0F14` |
| --- | --- | --- | --- |
| Principal | `--color-foreground` | `#EEEFF5` | 16.68:1 AAA |
| Secundario | `--color-foreground-secondary` | `#A3A8B8` | 8.07:1 AA |
| Muted (meta, captions, iconos) | `--color-foreground-muted` | `#8B90A0` | 6.01:1 AA |

Cuerpo y lead usan principal o secundario. Muted solo para meta, copyright, labels de ejes, iconos de línea.

### Acento y acción

| Rol | Token | Valor | Notas |
| --- | --- | --- | --- |
| Acento hover | `--color-accent-hover` | `#C7D2FE` | Un paso más claro, misma familia (índigo/lila). 12.83:1 sobre el fondo |
| Acento muted | `--color-accent-muted` | `color-mix(… #A5B4FC 14%)` | Fill de selección, no bloque de sección |
| Texto sobre acento | `--color-accent-foreground` | `#0E0F14` | 9.60:1. **Nunca blanco** sobre `#A5B4FC` (1.99:1, falla) |
| CTA primario (hero / cierre) | `--color-primary` / `--color-primary-foreground` | `#EEEFF5` / `#0E0F14` | Botón off-white, texto noche. El acento no pinta el botón principal. **Pendiente de confirmación de Emilio** |
| Anillo de foco | `--color-ring` | `#A5B4FC` | 2 px offset; ver logo |

El botón primario de la landing queda **off-white**, no lila, como propuesta de marca. Emilio aún no confirmó off-white vs lila: no se cambia hasta su respuesta. El lila marca la cifra, el link, el foco y, si hace falta, un botón secundario de texto. Así se evita el “SaaS púrpura” sin traicionar Noche lila.

### Bordes

Hairlines, no neón. El borde es el texto principal al 8 % (fuerte al 14 %).

| Rol | Token |
| --- | --- |
| Por defecto | `--color-border` → `color-mix(in srgb, var(--color-foreground) 8%, transparent)` |
| Fuerte | `--color-border-strong` → `color-mix(in srgb, var(--color-foreground) 14%, transparent)` |

### Estados (semántica, no decoración)

Tono bajado para convivir con la rampa. El color no es el único código: icono o texto.

| Rol | Token | Hex | Sobre `#0E0F14` |
| --- | --- | --- | --- |
| Éxito | `--color-success` | `#4CC38A` | 8.64:1 AA |
| Aviso | `--color-warning` | `#E8B86D` | 10.49:1 AA |
| Error | `--color-danger` | `#E5484D` | 4.89:1 AA (cuerpo; no usarlo en 12 px) |
| Info | `--color-info` | `#A5B4FC` | El acento; no un cuarto azul |

Fills de estado: `color-mix` al 14 % sobre la superficie, texto del estado encima (verificar el par si el fill cubre un bloque).

### Contraste WCAG AA (normativo)

Mínimos: texto normal 4.5:1; texto grande / iconos de UI / foco 3:1. Pares que se usan:

| Par | Ratio | Umbral |
| --- | --- | --- |
| `#EEEFF5` sobre `#0E0F14` | 16.68 | AAA |
| `#A3A8B8` sobre `#0E0F14` | 8.07 | AA |
| `#8B90A0` sobre `#0E0F14` | 6.01 | AA |
| `#A5B4FC` sobre `#0E0F14` | 9.60 | AA |
| `#0E0F14` sobre `#A5B4FC` | 9.60 | AA |
| `#0E0F14` sobre `#EEEFF5` | 16.68 | AA |
| `#4CC38A` / `#E8B86D` / `#E5484D` sobre `#0E0F14` | 8.64 / 10.49 / 4.89 | AA |
| `#FFFFFF` sobre `#A5B4FC` | **1.99** | **Prohibido** |

No hay tema claro en esta landing. `color-scheme: dark`.

### Qué no hacer con el color

- Gradientes de un matiz a otro (lila → azul, lila → rosa).
- Texto en degradé, glow `shadow-[…#A5B4FC…]`, blobs, orbes, grillas neón.
- Lavanda como color de cuerpo. Tres roles de texto, de la rampa.
- Pintar cada card con acento. Un momento por vista.
- Sombras de color. En oscuro, profundidad = escalón de superficie + hairline.

---

## Tipografía y escala

**Manrope** para UI, títulos y cuerpo. **IBM Plex Mono** solo para cifras, pasos numerados (`01`), meta técnica y labels de eje. Nadie más entra.

Pesos: 400 y 500. 600 solo en el wordmark o un énfasis raro. Nunca 700–900. Sin itálica de énfasis.

Carga (Developer, issue de layout): `next/font/google`, `display: "swap"`, subsets `latin`, variables `--font-manrope` y `--font-ibm-plex-mono`. No `@import` de Google Fonts en CSS. Fallback métrico en `tokens.css`.

### Escala (Manrope, noche: un poco más de leading y tracking que en claro)

| Rol | Token | Desktop | Móvil | Peso | Leading | Tracking |
| --- | --- | --- | --- | --- | --- | --- |
| Display / `h1` | `--text-display` | 64 px (clamp 40–72) | 40 px | 500 | 1.05 | −0.03 em |
| Título de sección `h2` | `--text-title` | 32 px | 28 px | 500 | 1.15 | −0.02 em |
| Ítem `h3` | `--text-heading` | 20 px | 18 px | 500 | 1.25 | 0 |
| Lead / subhead | `--text-lead` | 18–20 px | 18 px | 400 | 1.45 | 0 · color secundario · máx. 36 rem |
| Cuerpo | `--text-body` | 16 px | 16 px | 400 | 1.55 | 0 |
| UI / nav | `--text-ui` | 14 px | 14 px | 500 | 1.4 | 0 |
| Meta / caption | `--text-caption` | 12–13 px | 12 px | 400 | 1.35 | 0.01 em · muted o mono |

### Cifras (IBM Plex Mono)

| Rol | Tamaño | Peso | Features |
| --- | --- | --- | --- |
| Cifra de momento (hero / stat) | 28–32 px | 500 | `tabular-nums`, `font-variant-numeric: tabular-nums` |
| Cifra en tabla o lista | 14–16 px | 400 | tabular |
| Paso `01` `02` `03` | 13 px | 500 | muted o acento, nunca glow |
| Eje de chart | 12 px | 400 | muted |

Un formato de número en toda la página. La moneda sale del perfil / i18n: **nunca** hardcodear `Q` en JSX. `text-wrap: balance` en headings; `pretty` en cuerpo. Medida de prosa 45–75 ch (token `--width-prose`: 36 rem).

---

## Espaciado, radios, sombras y bordes

Grilla de **4 px**. Mismo tipo de objeto, mismo tamaño.

### Espacio

La rampa vive en `@theme` como `--spacing-*` (Tailwind 4: `p-4`, `gap-6`, `m-8`, `p-section`). `--space-*` son alias de `var(--spacing-*)` para CSS suelto. Base: `--spacing: 0.25rem` (grilla de 4 px). Prohibido `p-[13px]` y hex de espacio. Un múltiplo de 4 que no esté en la tabla (p. ej. 28) vale para alinear; no es un token nuevo.

| Token `@theme` | Alias CSS | Valor | Uso |
| --- | --- | --- | --- |
| `--spacing-1` … `--spacing-4` | `--space-1` … `--space-4` | 4 / 8 / 12 / 16 | Dentro de controles · `p-1`…`p-4` |
| `--spacing-5` `--spacing-6` | `--space-5` `--space-6` | 20 / 24 | Padding de card; gap de grupo |
| `--spacing-8` `--spacing-10` `--spacing-12` | `--space-8` `--space-10` `--space-12` | 32 / 40 / 48 | Entre grupos; header |
| `--spacing-16` `--spacing-20` | `--space-16` `--space-20` | 64 / 80 | Entre secciones (móvil / default) |
| `--spacing-24` `--spacing-32` | `--space-24` `--space-32` | 96 / 128 | Entre secciones desktop; aire del hero |
| `--spacing-section` / `--spacing-section-lg` | — | 80 / 128 | `py-section`, `py-section-lg` |

Hero desktop: 96–128 px del nav al `h1`. Móvil: 48–64. Padding de página: 24–32. Contenido máximo: `--width-content` 72 rem (~1152 px). Header: `--header-height` 64 px.

### Radios (anidados: interior = exterior − padding, mínimo 4)

| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-sm` | 6 px | Tag, keycap |
| `--radius-md` | 10 px | Botón, input, fila |
| `--radius-lg` | 16 px | Card, preview |
| `--radius-xl` | 20 px | Panel, menú |
| `--radius-full` | 9999 px | Solo avatar o punto. **No** botones ni cards |

### Sombras y profundidad

En oscuro, la sombra casi no existe.

- Cards y header: superficie + `--color-border`.
- Botón off-white: opcional `--highlight-inset` (`inset 0 1px 0 rgb(255 255 255 / 0.08)`) no aplica; el primario ya es claro. En controles oscuros elevados: ese inset.
- Flotantes (menú, popover): `--shadow-float` `0 8px 24px rgb(0 0 0 / 0.28)`, neutra.
- Cero sombras de acento.

### Bordes

1 px. Color `--color-border`. El estado activo puede usar `--color-accent` al 35 % de opacidad o `--color-border-strong`, no un trazo de 2 px neón.

---

## Logo · Órbita (concepto A)

Mark: un anillo / órbita, plano, un color. Wordmark: el nombre de producto en Manrope 500–600, 16–18 px, no un logotipo en degradé. Mientras el nombre sea provisional, el header puede ser **solo mark + nombre en texto** (`common.productName`).

**Geometría exacta:** exportar SVG desde Figma cuando haya acceso. No reconstruir el mark a ojo en código. No trazar órbitas decorativas “parecidas”.

### Tamaños

| Contexto | Mark | Wordmark |
| --- | --- | --- |
| Nav desktop | 28 px | 16–18 px, Manrope 500 |
| Nav móvil | 24 px | 16 px |
| Footer | 20–24 px | 14–16 px, muted |
| Favicon | 32 px (solo mark) | — |
| Apple touch | 180 px (solo mark) | — |
| OG | mark 96–128 px sobre campo `#0E0F14` | tagline en Manrope |

Mínimo digital del mark: **24 px** (16 px solo en favicon). No escalar de forma no uniforme.

### Espacio libre

Media altura del mark por cada lado. En nav, gap mark–wordmark: 10–12 px. No pegar el anillo al borde del viewport ni a un botón.

### Versiones

| Versión | Cuándo |
| --- | --- |
| Acento `#A5B4FC` sobre noche | Default (header, footer) |
| Noche `#0E0F14` sobre acento o sobre CTA claro | Invertido, raro |
| Monocromo `#EEEFF5` | Sobre foto o captura, si un día existe |
| Monocromo muted | Footer, si el acento compite con un CTA cercano |

Una versión por superficie. No mezclar acento + blanco + glow.

### Prohibido en el logo

- Glow, gradiente, sombra de color, sparkle, glass.
- Rotar el anillo como loading spinner.
- Recuadro lila detrás del mark (tile de app genérico).
- Emoji, wordmark en Plex Mono, outline doble.

### Favicon y OG

Rutas previstas (las dibuja quien exporte Figma; este PR no inventa SVG):

- `public/favicon.svg` — mark plano, acento sobre noche o mark recortado.
- `public/apple-touch-icon.png` — 180, fondo `#0E0F14`, mark centrado con espacio libre.
- `public/og.png` — 1200×630, fondo `#0E0F14`, mark + tagline «Tu dinero, claro y en calma.», sin mock de UI con datos reales, sin gradiente.

OG es una superficie de marca, no un screenshot del hero.

---

## Iconografía

Un set: **Lucide**, 18 px (16 px en nav densa), stroke **1.5**, color del rol de texto (muted o secondary). Gap al label: 8–10 px. Misma caja de ancho en listas.

- Decorativos junto a texto visible: `aria-hidden`.
- Control solo-icono: nombre accesible (`nav.openMenu`, etc.).
- Sin emoji. Sin iconos multicolor. Sin icono en cada `h3` de features si el título ya habla.
- “Qué no es”: sin iconos de prohibido gigantes; tipografía y espacio bastan.

---

## Motion

Una curva: `--ease-standard` `cubic-bezier(0.22, 1, 0.36, 1)`.

| Uso | Token | Tiempo |
| --- | --- | --- |
| Hover, press, toggle | `--duration-fast` | 150 ms |
| Menú, FAQ, tooltip | `--duration-base` | 200 ms |
| Entrada (una, al load) | `--duration-slow` | 400 ms |

Qué se anima: color, background, border, opacity, transform. Qué no: width, height, top, left, blur grande, `transition-all`.

- Hover de card: un escalón de superficie o hairline, no `scale`.
- Press: `scale(0.98)` en el botón, no en la card.
- FAQ: altura con grid/`auto` nativo o un fade corto; sin bounce.
- Una entrada al hero (fade + 8 px de rise). Las sections de abajo no vuelan.
- `prefers-reduced-motion: reduce`: tiempos ~0. Respeto obligatorio.
- Cero `animate-pulse` / ping en cromo. Nada flota en scroll.

---

## Dirección visual de la landing

Orden y copy: [`landing-outline.md`](./landing-outline.md) y `messages/es.json`. Aquí solo cómo se **ve**. UX/UI y Developer implementan; no se diseñan componentes en este PR.

### Header

Noche, 64 px, hairline inferior. Mark Órbita a la izquierda + nombre en Manrope. Links en 14 px secondary. **Entrar** es el único control de peso en la barra: botón off-white compacto (altura 36, radio `--radius-md`), no un segundo filled lila. Login no se duplica como ghost + filled. En móvil: mark, menú icono, Entrar. Sin pill flotante, sin blur de moda.

### Hero

Asimétrico. Texto a un lado (ópticamente al tercio superior), preview de producto al otro / debajo, ocupando al menos la mitad del ancho en desktop. Fondo: `#0E0F14` plano. Como mucho un velo radial **del mismo neutro** (p. ej. hacia `--color-surface`), nunca un halo lila.

- Un `h1` (`hero.title`), Manrope 500, sólido.
- Tagline de marca en lead o línea propia, secondary, máx. 36 rem.
- Un CTA primario off-white (`hero.primaryAction`) y un link secundario de texto (`hero.secondaryAction`). Nada más debajo: sin avatares, sin “trusted by”, sin badge `Introducing`.
- Momento: preview en código de un día o un mes (gastos, un límite al 80/90/100 %, una cifra en Plex Mono en acento). Datos verosímiles, no `$123,456`. Sin marca pintada dentro de la captura (el outline lo prohíbe).
- Móvil: título → lead → acciones → preview simplificado. Nada bajo 12 px.

### Features (`#features`)

No un grid de tres cards idénticas con emoji. Cuatro capacidades + el bloque «Qué no es». Ritmo: lista izquierda (icono de línea muted + `h3` + cuerpo) o 2×2 donde una celda es más ancha. Iconos opcionales; si hay, uno por ítem, mismo stroke. «Qué no es» es un recuadro sunken, texto secondary, sin cruz roja decorativa.

### How it works (`#how-it-works`)

Tres pasos en una columna (desktop puede ser tres columnas quietas). Número en Plex Mono (`01` `02` `03`), hairline que los une, no círculos con glow ni timeline 3D. Títulos `h3`. El paso 1 (entrar) no muestra datos reales.

### Pricing (`#pricing`)

Una sección honesta, no una tabla de planes inventada. Mucho aire, un `h2`, un párrafo. Si hay card, una sola, superficie, sin ribbon “Popular”. Sin toggle mensual/anual hasta que Emilio publique tarifa.

### FAQ (`#faq`)

Acordeón. Pregunta = `h3` visible (el mismo string que JSON-LD). Chevron Lucide muted. Panel abierto: sunken o raised un escalón, no acento de fondo. Diez ítems; no pills de categoría.

### CTA (`#cta`)

Cierre. Superficie un escalón (`--color-surface`), no un slab lila. Un `h2`, un lead, un botón off-white. Nota muted debajo. Este es el segundo (y último) momento de acción; no repetir tres botones.

### Footer

Hairline superior, compacto. Mark pequeño muted o acento según competencia con el CTA de arriba. Links legales 14 px. Copyright y tagline de footer en caption muted. Sin redes, sin app-store badges, sin newsletter.

### Legales (`/privacy`, `/terms`)

Modo **Read**. Misma cáscara. Un `h1`. Prosa a `--width-prose`, leading 1.6. Banner de borrador: raised + border, no amarillo grito; `--color-warning` solo en un punto o en el label. No marketing.

---

## Guía para UX/UI

- Componer con tokens. Si falta un valor, pedirlo aquí; no inventar un hex.
- Jerarquía: tamaño + color, no peso 700.
- Un CTA primario por vista. El hero y el cierre pueden repetir “Entrar”; el header lo sostiene en compacto.
- El preview de producto es el momento rico. El resto, quieto.
- Revisar móvil 390 y desktop 1280. El hero no deja una franja muerta.
- Accesibilidad: foco visible (`--color-ring`), targets ≥ 24 px (44 px táctil en nav/CTA), skip link, un `h1`, landmarks del outline.
- Copy: tuteo profesional (`tú`, `registra`, `pon`). No voseo. No reescribir la tagline; no añadir claims. Cualquier imagen nueva se consulta a Emilio.
- Skills: Impeccable (shape, typeset, polish), UI UX Pro Max (patrones de landing, a11y), unslop (quitar look de IA). Si una skill sugiere otra paleta o Inter/Syne/Orbitron, gana esta marca.

## Guía para Developer

- Importar `styles/tokens.css` desde `globals.css` (ya en este PR). Utilidades Tailwind 4: `bg-background`, `text-foreground`, `text-accent`, `font-sans`, `font-mono`, `rounded-lg`, `p-4` / `gap-6` / `p-section` (rampa `--spacing-*` en `@theme`). En CSS suelto: `var(--space-4)` (alias). No `p-[13px]`.
- En JSX: `className` con tokens. Prohibido `bg-[#A5B4FC]`, `text-[#0E0F14]`, `from-purple-500`.
- Tipografía: `next/font` → `--font-manrope` / `--font-ibm-plex-mono`. Body `font-sans`. Cifras `font-mono tabular-nums`.
- Textos: solo `messages/es.json`. `lang="es-GT"`. CTA `href` desde `config/site.ts` / `lib/env.ts`.
- Logo: SVG exportado de Figma en `public/`. No inline path inventado. `alt` vacío si va junto al nombre visible; si es solo mark, `alt` = nombre de producto.
- Motion: clases de transición nombradas; respetar `prefers-reduced-motion` (base en tokens).
- SEO/GEO: no `noindex`. OG usa fondo noche y tagline, no un PNG con texto rasterizado ilegible.
- Issue #5 puede crear `tokens.css` neutro: **reemplazar valores, conservar nombres semánticos**. Esta marca es la fuente; no volver a grises placeholder.

---

## Tabla de tokens

| Token | Valor |
| --- | --- |
| `--color-background` | `#0E0F14` |
| `--color-surface-sunken` | `#0A0B10` |
| `--color-surface` | `#16171F` |
| `--color-surface-raised` | `#1C1D27` |
| `--color-surface-overlay` | `#242532` |
| `--color-foreground` | `#EEEFF5` |
| `--color-foreground-secondary` | `#A3A8B8` |
| `--color-foreground-muted` | `#8B90A0` |
| `--color-border` | `color-mix(in srgb, var(--color-foreground) 8%, transparent)` |
| `--color-border-strong` | `color-mix(in srgb, var(--color-foreground) 14%, transparent)` |
| `--color-accent` | `#A5B4FC` |
| `--color-accent-hover` | `#C7D2FE` |
| `--color-accent-muted` | `color-mix(in srgb, var(--color-accent) 14%, transparent)` |
| `--color-accent-foreground` | `#0E0F14` |
| `--color-primary` | `#EEEFF5` |
| `--color-primary-foreground` | `#0E0F14` |
| `--color-ring` | `#A5B4FC` |
| `--color-success` | `#4CC38A` |
| `--color-warning` | `#E8B86D` |
| `--color-danger` | `#E5484D` |
| `--color-info` | `#A5B4FC` |
| `--font-sans` | Manrope, ui-sans-serif, system-ui, sans-serif |
| `--font-mono` | IBM Plex Mono, ui-monospace, monospace |
| `--spacing-1` … `--spacing-32` | 4–128 px en `@theme` (`p-4`, `gap-6`, …) |
| `--space-1` … `--space-32` | Alias CSS de `--spacing-*` |
| `--radius-sm` … `--radius-xl` | 6 / 10 / 16 / 20 |
| `--ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--duration-fast` / `base` / `slow` | 150 / 200 / 400 ms |

---

## Preguntas para Emilio (no bloquean el PR)

1. **Figma.** No pude leer el archivo. ¿El mark Órbita ya tiene SVG listo para exportar (tamaños, espacio libre, versión mono)? Si las medidas de Figma difieren, actualizo tokens y esta guía.
2. **Derivados.** Superficies `#16171F` / `#1C1D27`, hover de acento `#C7D2FE`. ¿Algún derivado sobra o falta?
3. **CTA primario off-white** (`--color-primary` `#EEEFF5`, texto `#0E0F14`) vs botón lila: **pendiente de tu respuesta**. No se cambia hasta que confirmes. El PR lo deja off-white.
4. **Nombre de producto** para el wordmark (sigue provisional).
5. **Tagline en copy:** ¿UX suma `hero.tagline` con «Tu dinero, claro y en calma.» o reemplaza parte del lead actual?
