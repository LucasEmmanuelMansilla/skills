# Reglas de imports

## Orden

1. React / React Native
2. Librerías externas
3. Alias `@/` o relativos a `stores`, `core`, `hooks`
4. Relativos locales (`./components`)

## Path aliases (foundation)

```typescript
import { useAppDispatch } from '@/stores/global';
```

## Prohibido

- Importar pantallas desde otras pantallas
- Import circular stores ↔ screens sin lazy boundary

## ESLint

`eslint-plugin-import` con resolver TypeScript — ver `templates/eslint/.eslintrc.js`.

## Barrel exports

JuntosPlus usa algunos `index.ts` en componentes. Usar solo cuando exporta API pública clara — evitar barrels gigantes que rompen tree-shaking.
