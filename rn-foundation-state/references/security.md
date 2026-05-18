# Seguridad

## Almacenamiento

| Tipo | Mecanismo |
|------|-----------|
| Token auth | rn-secure-storage |
| Refresh / MSAL config | secure storage |
| Preferencias UI | AsyncStorage |
| Tenant mapper cifrado | CryptoJS + env keys |

## Reglas

1. Nunca loguear tokens.
2. Limpiar cache en logout (`clearAuth`).
3. Rotar keys de cifrado por ambiente (QA vs Prod vars separadas en JuntosPlus).
4. Validar certificados SSL en prod (config nativa).

## Auth nativo

MSAL vía `ios/Modules/Auth` en JuntosPlus. Starter usa `lib/auth/AuthModule.ts` mock.

## Secrets

- `.env` gitignored
- Azure PAT en `~/.npmrc` personal (recomendado)
- No API keys en `global.ts` (deuda corregida)
