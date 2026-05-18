# Checklist — Quality gate (PR)

## Automático local

- [ ] `npm run lint` — 0 warnings
- [ ] `npm test` — pass
- [ ] `npm run check-format` (recomendado)

## Código

- [ ] TypeScript en archivos nuevos
- [ ] testID en elementos E2E relevantes
- [ ] Sin console.log de debug
- [ ] Sin secrets

## PR

- [ ] Título con ticket Jira
- [ ] Evidencia Before/Now si UI
- [ ] Tipo de cambio marcado en template
- [ ] Un PR por ticket

## E2E (si toca flujo crítico)

- [ ] Detox actualizado o smoke manual documentado

## Release

- [ ] CHANGELOG entry (feat/fix/refactor)
- [ ] Sin `[skip]` si debe ir a release notes
