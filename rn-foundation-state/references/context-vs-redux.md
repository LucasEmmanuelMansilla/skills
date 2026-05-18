# Context vs Redux

## Redux (global)

- auth, country, cart, featureFlags, deliveryDate, etc.

## Context (local UI)

JuntosPlus usa Context para:
- `CartContext` — estado UI del carrito en flujo
- `OrderContext` — wizard de pedido
- `ProductPageContext` — página de producto
- `ScrollQuickOrderContext` — scroll en home

## Regla

Si otro feature necesita el dato → Redux.  
Si solo la pantalla/flujo actual → Context OK.

Foundation starter: sin Context demo — añadir al copiar patrón de Cart.
