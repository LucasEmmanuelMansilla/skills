# Estado y networking

## Redux store

`stores/global.ts` combina:
- `mainReducer` (slices locales)
- Reducers de RTK Query (`foundationApi.reducer`)

## Factory API

### Starter (independiente)

```typescript
import { createFoundationApi } from '@/core/api/foundationApi';

const api = createFoundationApi({
  getDefaultParams: async () => ({ platform, lang: 'esp', cid }),
  afterResponseHook: async (response, api) => { /* 401 refresh */ },
});
```

### Producción KOF

Reemplazar por `@juntos/rtk-api`:

```typescript
import { createJuntos } from '@juntos/rtk-api';

const baseJuntosApi = createJuntos({ getDefaultParams, afterResponseHook });
export const juntosApi = baseJuntosApi.injectEndpoints({ ... });
```

## injectEndpoints por feature

```typescript
// src/screens/Catalog/api/catalogApi.ts
export const catalogApi = baseFoundationApi.injectEndpoints({
  endpoints: (builder) => ({
    getCatalogProducts: builder.query(...),
  }),
});

// Re-export en global.ts o import reducer en combineReducers
```

## Refresh 401

Patrón en `starter/src/stores/global.ts`:
1. Detectar 401
2. Verificar `isAuthenticated`
3. `refreshToken()` → `CacheUtil.setAuth` → `dispatch(setAuthData)`
4. Retornar `{ refreshInitialQuery: true }`

## Headers

| Header | Valor |
|--------|-------|
| Authorization | Bearer token |
| Platform | Android / iOS |
| Accept-Language | esp (o por país) |
| ocp-apim-subscription-key | Solo en APIs APIM — desde env |

**Nunca hardcodear subscription keys** (deuda JuntosPlus corregida en foundation).
