# Onboarding — Día 1

## Prerrequisitos

- Node >= 18
- Xcode / Android Studio
- [RN Environment Setup](https://reactnative.dev/docs/environment-setup)

## Setup foundation starter

```bash
cd react-native-foundation/starter
cp .env.example .env
npm install
chmod +x scripts/setup-project.sh
npm run setup-project
```

## Correr app

Terminal 1: `npm start`  
Terminal 2: `npm run ios` o `npm run android`

> Si faltan carpetas nativas, ver README — generar con RN CLI 0.80.3.

## Explorar código (orden)

1. `src/App.tsx` → `Main.tsx`
2. `src/navigators/RootNavigator.tsx`
3. `src/screens/Login/LoginScreen.tsx`
4. `src/screens/Catalog/CatalogScreenController.tsx`
5. `src/stores/global.ts`
6. `src/utils/cache/CacheUtils.ts`

## Leer

- `SKILLS.md` (secciones: Arquitectura, Auth, APIs)
- `decision-records/001` y `002`

## Ejercicio

Agregar un producto mock en `getCatalogProducts` queryFn y verlo en la tab Catálogo.

## KOF específico

Si el proyecto usa paquetes privados, configurar `.npmrc` con PAT Azure (ver README JuntosPlus).
