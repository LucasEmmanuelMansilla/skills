# Checklist — Auditoría arquitectónica

## Estructura

- [ ] Pantallas en `src/screens/<Feature>/`
- [ ] Sin lógica de negocio pesada en `components/`
- [ ] `global.ts` < 300 líneas o APIs split por dominio
- [ ] Navigators modulares (no monolito >200 líneas)

## Estado

- [ ] Auth flujo cache → Redux
- [ ] Sin redux-persist añadido sin ADR
- [ ] serializableCheck habilitado
- [ ] Feature flags para rollouts

## Networking

- [ ] Sin API keys hardcoded
- [ ] Headers Platform + Language
- [ ] Refresh 401 implementado

## Navegación

- [ ] Rutas en enums tipados
- [ ] Sin imports screen → screen

## Deuda

- [ ] Revisar ADR-006 ítems aplicables
- [ ] % archivos JS < objetivo del sprint

## Score

- 90%+ checks → saludable
- 70-89% → plan de remediación
- <70% → bloquear features grandes hasta refactor base
