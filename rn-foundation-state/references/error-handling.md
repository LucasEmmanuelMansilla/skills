# Manejo de errores

## Niveles

| Nivel | Herramienta |
|-------|-------------|
| Render crash | ErrorBoundary |
| HTTP 401 | afterResponseHook + refreshToken |
| HTTP 4xx/5xx | RTK isError + UI retry |
| Auth inválido | setAuthError → Main cierra sesión |

## AsyncErrorHandler

Patrón JuntosPlus:

```typescript
type AsyncErrorHandler = Promise<{ hasError: boolean }>;
```

Usado en CacheUtils y useAuth.

## No hacer

- `serializableCheck: false` para silenciar warnings
- catch vacíos sin logging
