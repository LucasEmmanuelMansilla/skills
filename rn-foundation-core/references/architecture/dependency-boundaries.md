# Límites de dependencias

## Inversión de control

| Abstracción | Implementación prod | Implementación starter |
|------------|--------------------|-----------------------|
| API client | @juntos/rtk-api | createFoundationApi |
| Design system | @kof/ds-mobile | components/ui |
| Auth nativo | ios/Modules/Auth | lib/auth/AuthModule mock |
| Analytics | Amplitude/Rudder | AnalyticsService no-op |

## Reglas

1. Screens no importan implementaciones concretas de analytics — usan hooks de `core/analytics/`.
2. API keys solo desde `dotenv`.
3. Native modules detrás de `lib/*` con interface TypeScript en `specs/`.

## Paquetes que no deben filtrarse a components/

- @reduxjs/toolkit (usar hooks)
- axios directo (usar RTK Query; axios solo en auth puntual en JuntosPlus)
