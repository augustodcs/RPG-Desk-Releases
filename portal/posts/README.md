# Postagens do Portal do RPG Desk

As postagens são organizadas em subpastas dentro de `portal/posts/` (com leitura **recursiva**, permitindo granularizar subcategorias dentro do Feed no futuro sem alterar o aplicativo):

- `portal/posts/feed/` → **Feed & Devlog** (`category: "feed"`). Pode conter subpastas temáticas como `feed/releases/`, `feed/eventos/`, `feed/devlog/`, `feed/comunidade/`.
- `portal/posts/changelog/` → **Changelogs Oficiais** (`category: "changelog"`), dedicados às notas detalhadas de cada versão lançada.

## Modelo de Frontmatter

```markdown
---
id: "v0-4-1-feed-exemplo"
title: "Título Amigável da Atualização"
subtitle: "Subtítulo curto voltado para Mestres e Jogadores"
category: "feed" # "feed" | "changelog"
updateBadge: "FEATURE UPGRADE" # "MAJOR UPDATE" | "FEATURE ADDITION" | "FEATURE REMOVAL" | "FEATURE UPGRADE" | "HOTFIX" | "DEVLOG" | "EVENTO" | "COMUNIDADE"
version: "0.4.1" # Opcional para posts de evento/comunidade
relatedPostId: "v0-4-1-changelog-exemplo" # Opcional (ex.: post do Feed apontando para o Changelog completo)
pinned: true # true | false
publishedAt: "2026-12-09T23:50:00-03:00"
---

Texto amigável apresentando as novidades e benefícios para a mesa...
```
