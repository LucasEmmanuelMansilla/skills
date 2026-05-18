# Estructura de carpetas

```
src/
├── App.tsx
├── Main.tsx
├── AppNavigator.tsx          # delega a navigators/
├── navigators/               # foundation: modular
├── components/               # UI compartida
│   └── ui/                   # primitivos (Button, Text)
├── screens/                  # features screen-centric
│   └── <Feature>/
│       ├── <Feature>Screen.tsx
│       ├── <Feature>ScreenController.tsx  # opcional
│       ├── hooks/
│       ├── components/
│       ├── constants/
│       └── types.ts
├── hooks/                    # hooks cross-feature
│   └── auth/
├── stores/
│   ├── global.ts
│   ├── slices/
│   └── selectors/
├── core/
│   ├── api/
│   ├── FeatureFlags/
│   ├── CountryConfig/
│   ├── analytics/
│   └── observability/
├── context/                  # solo UI transitoria
├── utils/
│   └── cache/
├── lib/                      # native bridges
├── services/                 # managers (notifications…)
├── types/
│   └── navigation/
└── specs/                    # codegen native (opcional)

__tests__/                    # unit tests (raíz)
e2e/                          # Detox
```

## Qué NO crear

- `src/features/` — no es el patrón del equipo
- `src/repositories/` — no existe en JuntosPlus; usar RTK Query
- Tests dentro de `src/` — convención actual: `__tests__/`
