# Capas y escalabilidad

## Dependencias permitidas

```
screens → hooks, stores, components, core, utils, types
hooks   → stores, core, utils, types
stores  → core, utils, types
core    → utils, types
components → utils, types (no stores)
utils   → types
```

## Escalabilidad horizontal (features)

1. Nueva carpeta en `screens/`
2. Navigator propio si >3 rutas
3. `injectEndpoints` en archivo de API del dominio
4. Feature flags para rollout gradual

## Escalabilidad multi-país

- `CountryConfig/` — config estática por país
- `useByCountry` — selector de implementación
- Subcarpetas `screens/Loyalty/LoyaltyMexico/` solo si UI diverge

Ver `architecture/multi-country-strategy.md`.

## Anti-patrones de escala

- AppNavigator de 500+ líneas
- Duplicar Search v1 y v2 indefinidamente
- Slices de cart por país sin abstracción
