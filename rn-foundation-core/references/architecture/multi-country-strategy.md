# Estrategia multi-país

Extraída de JuntosPlus (MX, AR, BR, GT, PA, etc.).

## CountryConfig

`src/core/CountryConfig/` — monedas, formatos, URLs por país.

## useByCountry

Hook que retorna implementación según `state.country.code`:

```typescript
const Component = useByCountry({
  MX: MexicoComponent,
  AR: ArgentinaComponent,
  default: DefaultComponent,
});
```

## Cuándo subcarpeta por país

✅ UI legalmente distinta, flujos regulatorios distintos (Loyalty MX vs BR).

❌ Solo cambio de copy — usar i18n (`core/translations/`).

## i18n

`i18next` + `react-i18next` + archivos `es-MX`, `es-AR`, etc.

## Headers API

`Accept-Language` y `cid` (tenant hash) por país — en `getDefaultParams`.
