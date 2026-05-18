# Guía — Migración JS → TS

## Estado JuntosPlus

~265 archivos `.js/.jsx` vs ~1236 `.ts/.tsx` (~18% legacy).

Concentrado en: Loyalty, LoyaltyStore, Checkout, Orders.

## Estrategia incremental

1. **Congelar** nuevos archivos `.js` — lint rule opcional.
2. **Por carpeta:** migrar cuando se toque la feature.
3. **Orden sugerido:**
   - `constants/`, `helpers/`
   - hooks
   - components
   - screens

## Pasos por archivo

1. Renombrar `.js` → `.ts` / `.tsx`
2. Añadir tipos de props y estado
3. Tipar imports de RTK y navigation
4. Corregir errores TS
5. PR pequeño (<500 líneas ideal)

## @ts-expect-error

Solo para librerías sin tipos (ej. rn-crypto-js legacy). Comentar por qué.

## Validación

```bash
npm run lint
npm test
```

No requiere migración completa para adoptar foundation standards.
