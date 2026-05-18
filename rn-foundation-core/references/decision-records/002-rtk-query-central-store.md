# ADR-002: RTK Query en store central

## Estado

Aceptado

## Contexto

JuntosPlus usa `@juntos/rtk-api` con múltiples APIs (`createJuntos`, `createLoyaltyMexico`, etc.) registradas en `src/stores/global.ts` con `injectEndpoints`.

## Decisión

1. Un `configureStore` en `stores/global.ts`.
2. Factory `createFoundationApi` (starter) o `createJuntos` (prod KOF).
3. Extender endpoints por feature con `injectEndpoints` en archivos separados.

## Consecuencias

- Cache de RTK Query unificado.
- Middleware de refresh 401 en un solo lugar.
- Riesgo: `global.ts` crece — mitigar con archivos por dominio.

## Referencia

`starter/src/stores/global.ts`, `starter/src/core/api/foundationApi.ts`
