---
name: rn-foundation-features
description: >
  Crear pantallas, hooks y ScreenControllers en apps React Native Foundation
  (screen-centric). Usar al implementar una feature nueva, feature flags o
  coexistencia legacy/nuevo. No usar para store/RTK (rn-foundation-state) ni
  rutas de navegación (rn-foundation-navigation).
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — Features

Guía para crear features siguiendo el patrón screen-centric de JuntosPlus.

## Cuándo usar

- Nueva pantalla o módulo de dominio
- Feature flag que elige entre UIs
- Coexistencia legacy + implementación nueva
- Hooks de dominio reutilizables

## Procedimiento: nueva feature

1. Crear `src/screens/<Feature>/`
2. Añadir `types.ts` si hay props de navegación locales
3. Crear `<Feature>Screen.tsx` (presentacional)
4. Si hay flag o legacy: `<Feature>ScreenController.tsx`
5. Hooks en `screens/<Feature>/hooks/` o `src/hooks/<feature>/`
6. Endpoints RTK en archivo separado → re-export en `global.ts` (ver skill state)
7. Registrar ruta en `Routes.ts` y `Stacks.ts` (ver skill navigation)
8. Añadir al navigator de dominio (no AppNavigator monolítico)

## ScreenController

Obligatorio cuando:

- Feature flag elige entre UIs
- Coexistencia legacy/nuevo
- Provider local envuelve la pantalla

```typescript
const [flag] = useFeatureFlags(['NewCatalogDesign']);
return flag.isEnabled ? <NewScreen /> : <LegacyScreen />;
```

Ver `assets/HomeScreenController.tsx` y `references/screen-controller.md`.

## Hooks

```typescript
interface UseXReturn {
  doSomething: () => Promise<void>;
}

const useX = (): UseXReturn => {
  const dispatch = useAppDispatch();
  return { doSomething };
};
```

Reglas:

- Prefijo `use`
- Un hook = una responsabilidad
- No llamar APIs directamente si existe endpoint RTK Query

## Organización por carpeta

```
screens/Catalog/
  CatalogScreen.tsx
  CatalogScreenController.tsx
  LegacyCatalogScreen.tsx
  hooks/
  components/
  constants/
```

## Reutilización

| Tipo | Ubicación |
|------|-----------|
| UI genérica | `components/` |
| Lógica cross-feature | `hooks/` |
| Formateo | `utils/` |
| Tipos compartidos | `types/` |

Si solo una pantalla lo usa → quedarse en `screens/<Feature>/`.

## Plantillas

Copiar desde `assets/`:

- `FeatureScreen.tsx.template`
- `FeatureScreenController.tsx.template`
- `useFeature.ts.template`

## Referencias

| Archivo | Contenido |
|---------|-----------|
| `references/screen-controller.md` | Patrón controller |
| `references/feature-flags.md` | Flags y rollout |
| `references/context-vs-redux.md` | Qué va en Context vs Redux |
| `references/new-feature.md` | Checklist nueva feature |

## Validación

- [ ] Checklist `references/new-feature.md` completado
- [ ] Sin lógica de API en componentes
- [ ] Controller solo si aplica (flag/legacy/provider)
- [ ] Ruta registrada y navigator de dominio actualizado

## Fuente de verdad

- `SKILLS.md` § "Cómo crear nuevas features"
- `starter/src/screens/Catalog/` — demo ejecutable
- `templates/screen/` en el repo
