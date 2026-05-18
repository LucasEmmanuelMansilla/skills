# Política TypeScript

## Config base

```json
{
  "extends": "@react-native/typescript-config",
  "compilerOptions": {
    "moduleSuffixes": [".android", ".ios", ""]
  }
}
```

## Migración JS → TS

~18% archivos `.js` en JuntosPlus (Loyalty, Checkout). Nuevo código: **solo TS**.

Migración incremental: ver `migration-guides/js-to-ts-migration.md`.

## Tipado obligatorio

- Props de navegación (`NativeStackScreenProps`)
- Retorno de hooks (`interface UseXReturn`)
- Estado Redux (slices tipados)
- RTK Query responses

## strict mode

Hereda de preset RN (permisivo). Recomendación gradual: habilitar `strict: true` en proyectos nuevos.

## any

Evitar. Usar `@ts-expect-error` con comentario si inevitable (ej. CryptoJS legacy).
