# Guía — Adoptar en proyecto existente

## Fase 1 — Tooling (sin romper app)

```bash
# Desde raíz del proyecto existente
cp -r react-native-foundation/templates/eslint/.eslintrc.js .
cp -r react-native-foundation/templates/prettier/.prettierrc.js .
cp -r react-native-foundation/templates/husky/.husky ./
```

Ajustar paths si la estructura difiere.

## Fase 2 — Estándares

1. Comparar estructura con `standards/folder-structure.md`.
2. Documentar gaps en ticket de arquitectura.
3. No renombrar masivamente en un solo PR.

## Fase 3 — Patrones incrementales

| Patrón | Acción |
|--------|--------|
| Navigators modulares | Extraer 5 rutas por PR de AppNavigator |
| injectEndpoints split | Mover endpoints de global.ts por dominio |
| ScreenController | Solo en pantallas con flag/legacy nuevas |
| Path aliases | Habilitar `@/` para archivos nuevos |

## Fase 4 — CacheUtils

Si el proyecto ya tiene persistencia distinta:
- Mapear keys existentes al enum StorageKey
- Mantener orden cache → Redux en auth

## Fase 5 — SKILLS como contrato

Enlazar `SKILLS.md` en README del proyecto.  
PR reviews referencian secciones relevantes.

## Qué NO hacer en adopción

- Reescribir Loyalty en un sprint
- Cambiar state manager
- Migrar todo JS→TS de golpe

Ver `js-to-ts-migration.md` y `modularize-app-navigator.md`.
