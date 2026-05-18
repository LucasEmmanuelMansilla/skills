# ADR-003: CacheUtils manual sin redux-persist

## Estado

Aceptado

## Contexto

JuntosPlus persiste auth, país, búsquedas recientes, etc. vía `CacheUtils.ts` con `rn-secure-storage` + AsyncStorage. No usa `redux-persist`.

## Decisión

Foundation mantiene `CacheUtils` como única capa de persistencia. Hidratación explícita en `Main.tsx` / `useAuth`.

## Consecuencias

- Control fino de qué se persiste y cuándo.
- Orden auth: cache → Redux (documentado en SKILLS.md).
- Más código boilerplate que redux-persist.

## Alternativas rechazadas

- redux-persist — no usado en proyecto fuente.
