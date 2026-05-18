---
name: rn-foundation-navigation
description: >
  Navegación tipada en React Native Foundation: Routes, Stacks, navigators por
  dominio. Usar al registrar rutas, crear navigators o modularizar AppNavigator.
  No usar para Redux/RTK ni implementación de pantallas.
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — Navigation

Navegación tipada con React Navigation y navigators por dominio.

## Cuándo usar

- Añadir o modificar rutas
- Crear navigator de dominio (`CreditNavigator`, etc.)
- Modularizar AppNavigator monolítico
- Tipar params de navegación

## Procedimiento: nueva ruta

1. Añadir enum en `types/navigation/Routes.ts`
2. Definir params en `Stacks.ts` (o tipos locales en screen)
3. Registrar pantalla en navigator de dominio
4. Navegar con `navigation.navigate(Route.X, params)` — nunca import directo a pantalla

## Estructura

```
types/navigation/
  Routes.ts      # enums de rutas
  Stacks.ts      # tipos de params por stack
navigators/
  RootNavigator.tsx   # auth vs main
  MainNavigator.tsx
  <Domain>Navigator.tsx
```

## Escalabilidad

- Navigator propio si el dominio tiene >3 rutas
- No acumular todo en un AppNavigator de 400+ líneas
- Ver `references/modularize-app-navigator.md`

## Anti-patrones

- ❌ `import CartScreen from '../Cart/CartScreen'`
- ✅ `navigation.navigate(MainRoute.Cart, { cartTotal })`
- ❌ Strings mágicos para nombres de ruta
- ❌ Params sin tipar

## Plantilla

`assets/FeatureNavigator.tsx.template` — navigator de dominio.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| `references/navigation.md` | Guía navegación |
| `references/navigation-typing.md` | Ejemplo tipado |
| `references/modularize-app-navigator.md` | Migración monolito |

## Validación

- [ ] Ruta en `Routes.ts` y tipos en `Stacks.ts`
- [ ] Pantalla en navigator de dominio correcto
- [ ] Sin imports pantalla→pantalla
- [ ] Params tipados en navigate

## Fuente de verdad

- `SKILLS.md` § arquitectura bootstrap
- `starter/src/types/navigation/`, `starter/src/navigators/`
- `examples/navigation-typing.md` en el repo
