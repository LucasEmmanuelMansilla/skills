# Guía — Modularizar AppNavigator

## Problema

JuntosPlus `AppNavigator.tsx` ~470 líneas, ~50+ rutas — difícil de mantener y revisar.

## Objetivo (foundation)

```
src/navigators/
  RootNavigator.tsx
  AuthStack.tsx
  MainTabs.tsx
  CatalogStack.tsx   # ejemplo
```

`AppNavigator.tsx` solo re-exporta RootNavigator.

## Plan de migración (JuntosPlus)

### Sprint 1
- Crear `navigators/` folder
- Extraer AuthStack (Login, Onboarding, Jaas)
- Extraer MainTabs

### Sprint 2
- Extraer stacks por dominio: Cart, Search, Loyalty
- Cada stack en su archivo con tipos locales

### Sprint 3
- AppNavigator.tsx < 50 líneas
- Tests de navegación smoke (Detox)

## Reglas durante migración

- No cambiar nombres de rutas (breaking para deep links)
- Mantener enums en `types/navigation/Routes.ts`
- Un PR por navigator extraído

## Referencia

`starter/src/navigators/`
