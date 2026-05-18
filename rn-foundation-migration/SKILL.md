---
name: rn-foundation-migration
description: >
  Adoptar React Native Foundation en proyecto existente o greenfield desde
  starter. Usar al migrar arquitectura, modularizar navigator o onboarding de
  equipo. No usar para desarrollo diario de features (otras skills modulares).
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — Migration

Adopción de la foundation en proyectos nuevos o existentes.

## Cuándo usar

- Proyecto greenfield desde `starter/`
- Adoptar patrones en app legacy
- Migrar JS → TS
- Modularizar AppNavigator monolítico
- Onboarding día 1 / semana 1

## Greenfield (proyecto nuevo)

1. Clonar repo y usar `starter/`
2. `cp .env.example .env` → `npm install` → `npm run setup-project`
3. Seguir `references/migration-guides/greenfield-from-starter.md`

## Proyecto existente

1. Copiar `templates/eslint`, `templates/prettier`, `templates/husky` a la raíz
2. Seguir `references/migration-guides/adopt-in-existing-project.md`
3. Alinear carpetas con `references/folder-structure.md`
4. Instalar skills del equipo: `npx skills add <owner>/react-native-foundation`

Orden sugerido de adopción:

1. Tooling (lint, husky, commits)
2. Estructura de carpetas
3. Navegación tipada + modularización
4. Store central + RTK Query
5. CacheUtils (reemplazar redux-persist si existe)

## Migraciones específicas

| Guía | Cuándo |
|------|--------|
| `js-to-ts-migration.md` | Reducir archivos `.js` legacy |
| `modularize-app-navigator.md` | AppNavigator >200 líneas |

## Onboarding equipo

| Archivo | Contenido |
|---------|-----------|
| `references/onboarding/day-1-setup.md` | Setup día 1 |
| `references/onboarding/week-1-flow.md` | Flujo semana 1 |
| `references/onboarding/glossary.md` | Glosario |

## Skills recomendadas post-migración

Instalar al menos:

```bash
npx skills add <owner>/react-native-foundation \
  --skill rn-foundation-core \
  --skill rn-foundation-state \
  --skill rn-foundation-navigation \
  -a cursor -y
```

Añadir `rn-foundation-features` y `rn-foundation-quality` según rol.

## Validación de adopción

- [ ] Lint y tests en CI
- [ ] Estructura alineada a `folder-structure.md`
- [ ] Sin AppNavigator monolítico (o plan de modularización)
- [ ] ADRs leídos para decisiones 001–006

## Fuente de verdad

- `migration-guides/` y `onboarding/` en el repo
- `README.md` — inicio rápido starter
