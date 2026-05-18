# Reglas de ownership

## Por carpeta

| Carpeta | Owner típico |
|---------|--------------|
| `screens/<Feature>/` | Squad de la feature |
| `core/api/`, `stores/global.ts` | Platform / arquitectura |
| `components/ui/` | Design system / platform |
| `navigators/` | Platform + coordinación |
| `e2e/` | QA + feature squad |
| `templates/`, `SKILLS.md` | Platform team |

## Cambios que requieren review de platform

- Modificar `global.ts` middleware
- Nueva dependencia nativa
- Cambio en `CacheUtils` keys
- Alterar contrato de `@juntos/rtk-api`

## CODEOWNERS sugerido

```
/starter/src/stores/     @platform-team
/SKILLS.md               @platform-team
/decision-records/       @platform-team
```
