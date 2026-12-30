# Contribuir · lading-finances

Landing pública de Finances (Next.js). Emilio es el product owner y el único que mergea a `main` (vía Agents). Ningún agente mergea.

## Antes de tocar código

1. Leé `AGENTS.md`, tu rol en `docs/agents/` y `docs/branching.md`.
2. Tomá **un** issue. La rama lleva el número de ese issue.
3. Un worktree por agente y por rama, desde `origin/main` actualizado.
4. El Developer no empieza otra issue si hay un PR esperando.

```text
git fetch origin
git switch -c docs/1-ejemplo origin/main
```

## Nombres

- Ramas: `feat/<n>-<corto>`, `fix/<n>-<corto>`, `docs/<n>-<corto>`, `chore/<n>-<corto>`.
- Commits: Conventional Commits en inglés.
- Archivos en kebab-case; componentes en PascalCase.
- Rutas en inglés; textos en es-GT vía `messages/es.json` (nada escrito en el JSX).

## PR

1. Developer (05) abre el PR a `main` con la plantilla (incluye checklist SEO/GEO).
2. Architecture Guardian (02) y Security & QA (04) revisan. Security puede bloquear.
3. `pnpm lint`, `pnpm typecheck` y `pnpm build` en verde.
4. Emilio/Agents mergea cuando ambos aprobaron. Ningún agente mergea.

Detalle: [docs/branching.md](docs/branching.md). Checklist SEO: [docs/seo-geo-checklist.md](docs/seo-geo-checklist.md).

## Marca y skills

La identidad ya está elegida: `docs/design/brand.md` y `styles/tokens.css` (Noche lila + Órbita). No se reabre paleta, logo ni tipografía.

Si el issue toca UI, UX/UI y Developer usan las skills de diseño del repo (`AGENTS.md`). La marca manda sobre cualquier skill.

Sin dependencias nuevas sin aprobación de Emilio. Sin librerías de tests ni Prettier salvo que Emilio las autorice.
