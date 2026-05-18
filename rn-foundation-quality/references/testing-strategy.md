# Estrategia de testing

Extraída del estado real de JuntosPlus (no teórica).

## Unit tests (Jest)

**Ubicación:** `__tests__/` en raíz (no colocated en `src/`).

**Qué testear:**
- Reducers Redux
- Helpers puros (fechas, moneda, validaciones)
- Mappers

**Qué NO testear hoy (convención equipo):**
- Componentes montados con Testing Library (instalada pero sin uso)

```bash
TZ="America/Mexico_City" npm test
```

## E2E (Detox)

**Ubicación:** `e2e/tests/`, configs por módulo en `e2e/configs/`.

**Flujos JuntosPlus:** login, home, favorites, search, promotions, profile.

**Foundation starter:** login, catalog.

**Requisito:** `testID` en elementos interactivos.

```bash
npm run e2e:login-ios
npm run e2e:catalog-ios
```

**Instalación Detox:** requiere `npm install` sin `--ignore-scripts` y carpetas `ios/`/`android/` generadas. Si postinstall falla en CI, usar agente macOS con permisos de escritura en `~/Library/Detox`.

## CI

JuntosPlus: Azure Pipelines — Sonar en `dev`, builds en `qa`/`staging`. **Tests unitarios no en CI** (gap documentado).

Recomendación foundation: añadir `npm test` en pipeline.

## Cobertura objetivo

| Capa | Meta |
|------|------|
| Helpers/utils | >80% |
| Slices críticos (auth, cart) | >70% |
| Screens | E2E críticos |
| UI components | Opcional con Testing Library (futuro) |
