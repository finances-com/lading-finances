# AGENTS.md · lading-finances

Landing pública e indexable de Finances (repo `finances-com/lading-finances`). Emilio es el product owner. **Ningún agente mergea** a `main`.

Este archivo documenta las **skills de diseño** (issue #13). Las convenciones de producto (nada hardcodeado, `lib/env.ts`, `config/site.ts`, `messages/es.json`, SEO/GEO, estructura de carpetas) las completa el issue #3: extendé este archivo ahí, no lo reemplaces entero.

## Marca

Emilio ya eligió la identidad: **Noche lila + Órbita** (14 dic 2026). Fuente: `docs/design/brand.md` y `styles/tokens.css`. No se reabre paleta, logo ni tipografía.

Figma: https://www.figma.com/design/UsNi6eaTaA0jfuK0NcCiEA

## Skills de diseño

Copiadas tal cual desde `finances-com/app-finances` (`main`). No editar el contenido de las skills. Objetivo de calidad cuando toque visuales: nivel Copilot Money / Monarch.

| Skill | Rutas |
| --- | --- |
| Impeccable (`impeccable`) | `.agents/skills/impeccable`, `.cursor/skills/impeccable` |
| UI UX Pro Max (`ui-ux-pro-max`) | `.agents/skills/ui-ux-pro-max`, `.cursor/skills/ui-ux-pro-max` |
| unslop (`unslop`) | `.agents/skills/unslop`, `.cursor/skills/unslop` |

Agentes Cursor de Impeccable (`.cursor/agents/`):

- `impeccable-asset-producer.md`
- `impeccable-documenter.md`
- `impeccable-finish-reviewer.md`
- `impeccable-manual-edit-applier.md`
- `impeccable-motion-reviewer.md`

Hook de Impeccable: `.cursor/hooks.json`.

No hay `.claude/` ni `.codex/` versionados. No instalar `awesome-design-md` como skill (en app-finances solo se menciona como inspiración).

### Cuándo usarlas

**Hay que usarlas** en el trabajo de UI. No sirven para inventar otra marca.
- **03 UX/UI:** UI UX Pro Max e Impeccable (`shape`, `critique`) antes de entregar. unslop si ya hay visual.
- **05 Developer:** Impeccable (`polish`, `harden`) y unslop después de implementar y antes del PR, si el issue toca UI.
- **02 Guardian** y **04 Security:** Impeccable `audit` es opcional. Un hallazgo visual no bloquea un PR de seguridad.

### Precedencia

`docs/design/brand.md` y `styles/tokens.css` **mandan sobre cualquier skill**. Ninguna skill los sobrescribe, ni un `DESIGN.md` de la raíz.

## Equipo de agentes

Los 5 roles de este repo están en `docs/agents/`: 01 Orchestrator, 02 Architecture Guardian, 03 UX/UI Designer, 04 Security & QA, 05 Software Developer. Cada hilo de T3 Code lee `AGENTS.md` y su archivo de rol. Security no está dentro del Guardian. El Orchestrator parte el trabajo en issues y marca con listo los preparados. En issues de UX o Developer que toquen UI, el criterio de aceptación incluye usar las skills de diseño. Emilio pasa cada issue al hilo con `tomá el issue #12`. El Developer no empieza otra issue si hay un PR esperando. Guardian y Security revisan cada PR; Security puede bloquear. **Ningún agente mergea.** Solo Emilio.
