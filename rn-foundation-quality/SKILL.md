---
name: rn-foundation-quality
description: >
  Calidad en React Native Foundation: lint, tests, commits conventional, PRs,
  dependencias y quality gates. Usar antes de PR, al añadir dependencias o
  auditar consistencia. No usar para implementar features o estado.
license: MIT
metadata:
  author: react-native-foundation
  version: "1.0.0"
---

# React Native Foundation — Quality

Lint, tests, commits, PRs y gates de calidad del equipo.

## Cuándo usar

- Antes de abrir PR
- Añadir dependencia npm
- Release o auditoría arquitectónica
- Configurar ESLint/Husky en proyecto

## Comandos de calidad

```bash
npm run lint
npm run lint-fix
npm test
npm run check-format
npm run format
```

## Commits

Formato (commitlint):

```
<type>(<ticket>): [<country>] <description>
```

Tipos: `feat`, `fix`, `refactor`, `chore`, `docs`

`[skip]` en descripción para excluir de release notes.

## Code review mínimo

- [ ] Rutas tipadas en `Stacks.ts`
- [ ] Sin secrets hardcoded
- [ ] Cache antes de Redux en auth
- [ ] Tests para lógica pura nueva
- [ ] Evidencia visual en PR (Before/Now)
- [ ] Ticket Jira en título del PR

## Tests

**Unit:** helpers, reducers, mappers — sin montar componentes. TZ: `America/Mexico_City`.

**E2E (Detox):** flujos críticos; `testID` obligatorio.

Ver `references/testing-strategy.md`.

## Nueva dependencia

1. Completar `references/checklists/new-dependency.md`
2. ADR si cambia arquitectura
3. Verificar licencia y tamaño de bundle

**Prohibido sin ADR:** segunda librería de navegación, segundo state manager, ORM local.

## Checklists disponibles

| Archivo | Uso |
|---------|-----|
| `references/checklists/new-feature.md` | Nueva feature |
| `references/checklists/new-dependency.md` | Nueva dependencia |
| `references/checklists/quality-gate.md` | Gate pre-merge |
| `references/checklists/architectural-audit.md` | Auditoría |
| `references/checklists/release.md` | Release |

## TypeScript

Ver `references/standards/typescript-policy.md` — strict, sin `any` implícito.

## Referencias

| Carpeta/archivo | Contenido |
|-----------------|-----------|
| `references/checklists/` | Todos los checklists |
| `references/standards/` | TS, imports, naming |
| `references/testing-strategy.md` | Estrategia de tests |
| `references/configuration.md` | ESLint, Prettier, Husky |

## Validación pre-PR

- [ ] `npm run lint` sin warnings
- [ ] `npm test` pasa
- [ ] Commit con ticket y tipo correcto
- [ ] Checklist de feature/dependencia si aplica

## Fuente de verdad

- `SKILLS.md` § tests, commits, code reviews, dependencias
- `templates/eslint`, `templates/prettier`, `templates/husky` en el repo
