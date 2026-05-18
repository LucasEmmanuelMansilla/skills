# ADR-004: Path aliases opcionales (`@/`)

## Estado

Aceptado con migración gradual

## Contexto

JuntosPlus usa imports relativos profundos (`../../../stores/global`). `tsconfig.json` no define `paths`.

## Decisión

- **Foundation starter:** habilitar `@/*` → `src/*` en `tsconfig.json` y `jest.moduleNameMapper`.
- **Proyectos existentes:** migración gradual — no refactor masivo obligatorio.

## Consecuencias

- Imports más legibles en código nuevo.
- Proyectos legacy pueden convivir con relativos hasta migrar.

## Referencia

`starter/tsconfig.json`
