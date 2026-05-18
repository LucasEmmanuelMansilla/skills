# Convenciones de naming

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Pantallas | PascalCase + `Screen` | `CatalogScreen.tsx` |
| Controllers | `*ScreenController` | `CatalogScreenController.tsx` |
| Hooks | `use` + camelCase | `useAuth.ts` |
| Slices | `*Slice.ts` | `authSlice.ts` |
| Rutas (enum) | PascalCase, español OK | `TabRoute.Inicio` |
| Navigators | `*Navigator` | `AuthStack.tsx` |
| APIs RTK | `*Api` | `foundationApi` |
| Componentes UI | carpeta PascalCase | `ProductCard/` |
| Constantes | `constants/index.ts` | por feature |
| Tests unit | `*.test.ts` | `authSlice.test.ts` |
| Tests E2E | `*.test.ts` en `e2e/tests/` | `login.test.ts` |
| testID | kebab-case | `login-button` |

## Evitar

- Typos heredados: `Traning`, `Challange`, `Navigartor`
- Espacios en nombres de carpeta
- Mezclar inglés/español en el mismo enum sin criterio

## Commits

```
feat(AGL-12345): [MX] agregar filtro de catálogo
```
