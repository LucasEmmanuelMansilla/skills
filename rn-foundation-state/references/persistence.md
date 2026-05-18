# Persistencia

## CacheUtils

Única capa de persistencia (sin redux-persist).

| Dato | Storage |
|------|---------|
| Auth, tenant | `rn-secure-storage` |
| País, búsquedas, flags UI | AsyncStorage |
| Tenant cifrado | AsyncStorage + CryptoJS + env keys |

## API

```typescript
await CacheUtil.setAuth(authData);
const cached = await CacheUtil.getAuth();
await CacheUtil.clearAuth();
```

## Orden con Redux

**Siempre:** persistir → dispatch (solo si persist OK).

Ver `starter/src/hooks/auth/useAuth.ts`.

## Claves

Usar enum `StorageKey` interno — no strings mágicos dispersos.
