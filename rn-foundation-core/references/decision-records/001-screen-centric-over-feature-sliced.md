# ADR-001: Screen-centric sobre feature-sliced

## Estado

Aceptado

## Contexto

JuntosPlus organiza ~35 dominios bajo `src/screens/` (Home, Cart, Loyalty, etc.). No existe carpeta `features/`. La lógica de negocio vive junto a la UI de cada pantalla.

## Decisión

Mantener arquitectura **screen-centric** en react-native-foundation:

```
src/screens/<Dominio>/
  <Dominio>Screen.tsx
  <Dominio>ScreenController.tsx  # opcional
  hooks/
  components/
```

## Consecuencias

- **Positivo:** Alineación total con el código existente del equipo.
- **Positivo:** Onboarding directo — la ruta de archivo indica la feature.
- **Negativo:** Carpetas grandes en dominios maduros (Loyalty).
- **Mitigación:** Subcarpetas por subdominio (`LoyaltyStore/NewCore/`) y navigators por feature.

## Alternativas rechazadas

- Feature-sliced design (`features/cart/ui`, `features/cart/model`) — no usado en JuntosPlus.
