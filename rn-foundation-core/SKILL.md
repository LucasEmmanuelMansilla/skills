---
name: rn-foundation-core
description: >
  Contrato arquitectónico React Native Foundation (screen-centric, RTK central,
  cache manual, navegación tipada). Usar al iniciar trabajo en un proyecto del
  equipo, revisar arquitectura o decidir dónde ubicar código. No usar para
  rendimiento de listas/animaciones (ver vercel-react-native-skills).
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — Core

Contrato arquitectónico extraído de JuntosPlus v4.7.9. Define filosofía, capas y reglas no negociables.

## Cuándo usar

- Inicio de tarea en un proyecto que sigue esta foundation
- Dudas sobre dónde ubicar archivos o qué patrón aplicar
- Code review de arquitectura o acoplamiento
- Evaluar si un cambio requiere ADR

## Cuándo NO usar

- Optimización de listas, Reanimated, Expo — usar `vercel-react-native-skills`
- Crear una pantalla concreta — usar `rn-foundation-features`
- Endpoints Redux/RTK — usar `rn-foundation-state`

## Filosofía (5 pilares)

1. **Screen-centric:** dominio en `src/screens/<Dominio>/`, no en `src/features/`
2. **Redux central + RTK Query:** un store (`stores/global.ts`), APIs por `injectEndpoints`
3. **Persistencia manual:** `CacheUtils` — sin `redux-persist`
4. **Navegación tipada:** enums en `types/navigation/Routes.ts` + `Stacks.ts`
5. **Sin lógica de negocio KOF:** solo patrones reutilizables

## Reglas no negociables

| # | Regla |
|---|-------|
| 1 | Lint sin warnings (`npm run lint`) |
| 2 | Tests unitarios en pre-commit |
| 3 | Commits conventional + ticket: `feat(AGL-123): [MX] descripción` |
| 4 | Sin secrets en código — `.env` + dotenv |
| 5 | Auth sensible en secure storage vía `CacheUtils` |
| 6 | `serializableCheck: true` en store |
| 7 | No importar pantalla → pantalla; navegar por rutas tipadas |
| 8 | Persistir cache **antes** de dispatch Redux en auth |

## Bootstrap oficial

```
index.js → App.tsx → Main.tsx → AppNavigator → navigators/*
```

| Archivo | Rol |
|---------|-----|
| `App.tsx` | Provider, NavigationContainer, ErrorBoundary, SafeAreaProvider |
| `Main.tsx` | Restauración sesión, refetch perfil, cierre por `hasError` |
| `AppNavigator` | Delega a `navigators/` (no monolito) |

## Capas

| Capa | Ruta | Responsabilidad |
|------|------|-----------------|
| Screens | `src/screens/` | UI + orquestación |
| Hooks | `src/hooks/` | Lógica reutilizable |
| Stores | `src/stores/` | Redux + RTK Query |
| Core | `src/core/` | API, flags, analytics, country |
| Utils | `src/utils/` | Cache, formatters |
| Lib | `src/lib/` | Bridges nativos |
| Components | `src/components/` | UI compartida |

Dependencias permitidas: ver `references/architecture/layers.md`.

## Evitar acoplamiento

- ❌ `import CartScreen from '../Cart/CartScreen'`
- ✅ `navigation.navigate(MainRoute.Cart, { cartTotal })`
- ❌ Lógica de API en componentes → hooks + RTK Query
- ❌ Estado duplicado en Context y Redux

## Deuda conocida (no replicar)

Ver `references/decision-records/006-known-debt-from-juntosplus.md`:

- AppNavigator monolítico
- `serializableCheck: false`
- API keys hardcoded
- ~18% archivos JS legacy

## Referencias en esta skill

| Archivo | Contenido |
|---------|-----------|
| `references/architecture-overview.md` | Vista general |
| `references/architecture/layers.md` | Dependencias entre capas |
| `references/standards/` | Estructura, imports, naming, ownership |
| `references/decision-records/` | ADRs 001–006 |

## Validación

- [ ] Código nuevo respeta capas y dependencias
- [ ] Sin imports pantalla→pantalla
- [ ] Cambio arquitectónico tiene ADR si aplica

## Fuente de verdad (repo completo)

- `SKILLS.md` en la raíz del repo `react-native-foundation`
- `starter/src/` para ejemplos ejecutables
