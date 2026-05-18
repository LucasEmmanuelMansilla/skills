# ADR-005: ScreenController obligatorio en casos específicos

## Estado

Aceptado

## Contexto

Solo 9 pantallas en JuntosPlus usan `*ScreenController.tsx` (Home, Cart, Profile, etc.). El patrón no es universal.

## Decisión

Usar `*ScreenController.tsx` **solo cuando**:

1. Feature flag elige entre implementaciones.
2. Coexistencia legacy / nuevo diseño.
3. Provider de contexto local envuelve la pantalla.

En otros casos: pantalla única sin controller.

## Referencia

`starter/src/screens/Catalog/CatalogScreenController.tsx`  
`examples/HomeScreenController.tsx`
