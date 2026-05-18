---
name: rn-foundation-state
description: >
  Estado en React Native Foundation: Redux Toolkit, RTK Query central,
  CacheUtils sin redux-persist, orden auth cache→Redux. Usar al crear endpoints,
  slices, hooks de auth o persistencia. No usar para navegación ni UI de pantallas.
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — State

Gestión de estado global, red y persistencia manual.

## Cuándo usar

- Crear o modificar endpoints RTK Query
- Redux slices, selectors
- Flujos de auth, sesión, cache
- Decidir Context vs Redux

## Cuándo NO usar

- Registrar rutas de navegación
- Crear componentes de pantalla
- Performance de listas

## Tipos de estado

| Tipo | Cuándo | Dónde |
|------|--------|-------|
| Redux slice | Estado global de app | `stores/slices/` |
| RTK Query | Datos de servidor | `injectEndpoints` |
| Context | UI transitoria (scroll, wizard local) | `context/` |

**No usar Context para:** auth, carrito global, país, feature flags.

## Factory API

```typescript
const baseApi = createFoundationApi({
  getDefaultParams,
  afterResponseHook, // 401 → refresh token
});
export const featureApi = baseApi.injectEndpoints({ ... });
```

Headers estándar: `Authorization`, `Platform`, `Accept-Language`.

Ver `assets/global-store-injectEndpoints.ts` y `references/rtk-query-injection.md`.

## Orden crítico en auth

1. `CacheUtil.setAuth(data)`
2. Si éxito → `dispatch(setAuthData(data))`
3. En error → **no** actualizar Redux

Sesión al iniciar: `Main.tsx` → `handleAuthentication(country)` lee cache antes de tabs.

Cierre: `CacheUtil.clearAuth()` → `dispatch(resetAuth())`.

Ver `assets/useAuth-pattern.ts` y `assets/CacheUtils-usage.ts`.

## Store global

- `stores/global.ts` — configureStore + APIs
- Nuevos reducers en `mainReducer.ts` en **orden alfabético**
- `serializableCheck: true` (obligatorio)

## Errores

| Nivel | Mecanismo |
|-------|-----------|
| UI global | `ErrorBoundary` |
| API 401 | `afterResponseHook` → refresh token |
| API otros | RTK `isError` + UI retry |
| Auth fatal | `setAuthError` → Main cierra sesión |

No silenciar con `serializableCheck: false`.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| `references/state-and-networking.md` | RTK Query central |
| `references/persistence.md` | CacheUtils |
| `references/security.md` | Tokens, secure storage |
| `references/rtk-query-injection.md` | injectEndpoints |
| `references/error-handling.md` | Errores por capa |
| `references/context-vs-redux.md` | Límites Context |

## Validación

- [ ] Cache persistido antes de dispatch en auth
- [ ] Endpoint en archivo separado, re-export en global
- [ ] Sin `serializableCheck: false`
- [ ] Tests para reducers/helpers nuevos

## Fuente de verdad

- `SKILLS.md` § estado, APIs, side effects
- `starter/src/stores/global.ts`, `starter/src/hooks/auth/useAuth.ts`
- ADR `003-manual-cache-over-redux-persist`
