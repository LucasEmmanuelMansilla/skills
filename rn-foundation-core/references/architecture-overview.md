# Arquitectura — Overview

Extraída de JuntosPlus v4.7.9 (RN 0.80.3, React 19.1).

## Diagrama de capas

```
┌─────────────────────────────────────────┐
│  index.js → App.tsx → Main.tsx          │
├─────────────────────────────────────────┤
│  Navigation (React Navigation 7)        │
│    navigators/* (foundation)            │
│    AppNavigator.tsx (JuntosPlus)      │
├─────────────────────────────────────────┤
│  Screens (screen-centric)               │
│    *Screen / *ScreenController          │
├─────────────────────────────────────────┤
│  Hooks + Context (UI local)           │
├─────────────────────────────────────────┤
│  Redux Toolkit + RTK Query              │
│    @juntos/rtk-api (prod)               │
│    createFoundationApi (starter)        │
├─────────────────────────────────────────┤
│  CacheUtils (secure + async storage)    │
├─────────────────────────────────────────┤
│  Native modules (Auth, DeviceInfo…)     │
└─────────────────────────────────────────┘
```

## Entry points

| Archivo | Rol |
|---------|-----|
| `index.js` | AppRegistry, font scaling off |
| `App.tsx` | Provider, NavigationContainer, observability |
| `Main.tsx` | Sesión, refetch, error → logout |
| `AppNavigator.tsx` | Jerarquía de rutas |

## Decisiones

Ver `decision-records/` y `SKILLS.md`.
