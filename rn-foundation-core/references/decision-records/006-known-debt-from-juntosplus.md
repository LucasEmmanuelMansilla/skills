# ADR-006: Deuda técnica catalogada de JuntosPlus

## Estado

Documentado — no replicar en foundation

## Deuda detectada (≥10 ítems)

| # | Ítem | Ubicación / evidencia | Acción foundation |
|---|------|----------------------|-------------------|
| 1 | AppNavigator monolítico ~470 líneas | `src/AppNavigator.tsx` | Navigators modulares en `starter/src/navigators/` |
| 2 | Search + SearchV2 coexisten | `MainRoute.Search`, `MainRoute.NewSearch` | Un solo módulo search en nuevos proyectos |
| 3 | ~18% archivos JS legacy | Loyalty, Checkout, Orders | Migración documentada en `migration-guides/js-to-ts-migration.md` |
| 4 | API subscription key hardcoded | `global.ts` publicUserApi | Nunca en starter; usar env |
| 5 | `serializableCheck: false` | `stores/global.ts` | `true` en starter |
| 6 | Sin path aliases | `tsconfig.json` | `@/` opcional en starter |
| 7 | Typos en nombres | `TraningNavigator`, `Challange`, `legacyVulnerablities` | Naming review en checklists |
| 8 | LoyaltyStore fragmentado | Core/, NewCore/, InHouse/ | ADR por país solo si necesario |
| 9 | Babel split `.babelrc` + `babel.config.js` | raíz proyecto | Unificar en nuevos proyectos |
| 10 | Testing Library instalada sin uso | `package.json` devDeps | Documentar estrategia real en testing-strategy |
| 11 | Prettier no en pre-commit | `.husky/pre-commit` | Documentar `check-format` opcional |
| 12 | Tests no en CI Azure | `azure-pipelines.yaml` | Recomendar en quality-gate |
| 13 | Carpeta componente con espacio | `components/ DottedLine` | Lint / review |
| 14 | Cart legacy convive con nuevo | `LegacyCartScreen.tsx` | Controller pattern para migraciones |

## Decisión

Foundation corrige ítems 1, 4, 5, 6 explícitamente. El resto queda documentado para auditorías de proyectos existentes.
