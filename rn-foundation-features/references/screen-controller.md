# Patrón ScreenController

## Cuándo usar

- Feature flag (`useFeatureFlags`)
- Legacy + nuevo diseño en paralelo
- Provider local (ej. `ScrollContextProvider` en Home JuntosPlus)

## Estructura

```
screens/Catalog/
  CatalogScreenController.tsx   # branch
  CatalogScreen.tsx             # nuevo
  LegacyCatalogScreen.tsx       # viejo
```

## Implementación

Ver `starter/src/screens/Catalog/CatalogScreenController.tsx` y `examples/HomeScreenController.tsx`.

## Cuándo NO usar

Pantalla simple sin flags ni legacy — un solo `CatalogScreen.tsx` exportado al navigator.
