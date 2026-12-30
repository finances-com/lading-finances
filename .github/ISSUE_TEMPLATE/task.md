---
name: Task
about: Tarea de estructura de la landing (un rol, una rama)
title: ""
labels: []
assignees: []
---

## Rol

<!-- 01 Orchestrator, 02 Guardian, 03 UX/UI, 04 Security & QA, 05 Developer -->

## Rama

`feat/<n>-<corto>` / `docs/<n>-<corto>` / `chore/<n>-<corto>` desde `origin/main`. Un agente por worktree. Sin `--force`.

## Archivos a leer

-

## Archivos a crear/tocar

-

## Criterios de aceptación

- Diseño desde `docs/design/brand.md` y `styles/tokens.css`. Sin hex, `px` ni fuentes sueltas.
- Textos en `messages/es.json` (es-GT); nada escrito en el JSX.
- Si el issue toca UI, UX/UI y Developer usan las skills de diseño del repo.
- PR hacia `main`. Nadie mergea. Guardian (02) y Security (04) revisan.
- El Developer no empieza otra issue si hay un PR esperando.

## Depende de

<!-- Números de issue, o "puede empezar ahora" -->
