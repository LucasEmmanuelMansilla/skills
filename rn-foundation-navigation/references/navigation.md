# Navegación

## Stack

React Navigation 7: `native`, `native-stack`, `bottom-tabs`, `drawer`, `stack`.

## Tipado (obligatorio)

1. Enums en `src/types/navigation/Routes.ts`
2. Param lists en `Stacks.ts`
3. Generic en `createNativeStackNavigator<MainStackParamList>()`

```typescript
export enum MainRoute {
  Cart = 'Cart',
}

export type MainStackParamList = {
  [MainRoute.Cart]: { cartTotal: number } | undefined;
};
```

## Jerarquía JuntosPlus (referencia)

```
DrawerNavigator
├── Splash
├── AppStackInitial (Login, Onboarding…)
└── MainNavigator
    ├── TabsNavigator
    └── ~50 pantallas modales
```

## Jerarquía foundation (corregida)

```
RootNavigator
├── AuthStack → Login
└── MainTabs → Inicio | Catálogo
```

## Reglas

- Navigators por dominio en archivos separados.
- No acumular 50+ rutas en un solo archivo.
- Screen props: `NativeStackScreenProps<MainStackParamList, MainRoute.Cart>`

Ver `migration-guides/modularize-app-navigator.md`.
