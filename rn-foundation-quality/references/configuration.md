# Configuración del proyecto

## Archivos raíz

| Archivo | Propósito |
|---------|-----------|
| `babel.config.js` | Preset RN + Reanimated |
| `.babelrc` | dotenv (JuntosPlus — unificar en nuevos proyectos) |
| `metro.config.js` | Bundler + SVG (JuntosPlus) + Dynatrace opcional |
| `tsconfig.json` | TS + moduleSuffixes .ios/.android |
| `jest.config.js` | Unit tests |
| `.detoxrc.js` | E2E |
| `app.json` | Nombre app |

## TypeScript platform files

`moduleSuffixes: [".android", ".ios", ""]` permite `Login.android.ts` / `Login.ios.ts`.

## Codegen nativo (JuntosPlus)

`package.json` → `codegenConfig` → `src/specs/`.

## Scripts npm estándar

Ver `SKILLS.md` sección comandos.

## Setup inicial

```bash
chmod +x scripts/setup-project.sh
npm run setup-project
```

JuntosPlus: también `npm run dynatrace` y pods.
