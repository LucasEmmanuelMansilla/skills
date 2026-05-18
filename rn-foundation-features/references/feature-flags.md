# Feature flags

## Slice

`featureFlagsSlice` — boolean map en Redux.

## Hook

```typescript
const [newDesign] = useFeatureFlags(['NewCatalogDesign']);
if (newDesign.isEnabled) { ... }
```

## Fuente de datos (JuntosPlus)

Remote Config Firebase + slice local. Starter: valores iniciales en slice, override vía API en prod.

## Naming

PascalCase descriptivo: `NewDesignHome`, `NewCatalogDesign`.
