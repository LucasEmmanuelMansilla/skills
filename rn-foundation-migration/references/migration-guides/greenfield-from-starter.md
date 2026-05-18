# Guía — Proyecto nuevo desde starter

## 1. Clonar foundation

```bash
git clone <repo> my-app
cd my-app/starter
```

## 2. Configurar entorno

```bash
cp .env.example .env
# Editar BASE_URL y keys
```

## 3. Instalar

```bash
npm install
npm run setup-project
```

## 4. Renombrar app

- `app.json` → name y displayName
- Carpetas nativas si se generan con CLI

## 5. Reemplazar mocks

| Mock | Producción |
|------|------------|
| AuthModule | MSAL native bridge |
| createFoundationApi | @juntos/rtk-api |
| components/ui | @kof/ds-mobile |
| AnalyticsService | Amplitude |

## 6. Primera feature real

1. Copiar `templates/screen/` → `src/screens/Orders/`
2. Seguir `checklists/new-feature.md`
3. Registrar rutas

## 7. CI

Copiar `templates/azure-pipelines/` y adaptar triggers.

## 8. Equipo

Onboarding: `onboarding/day-1-setup.md`  
Contrato: `SKILLS.md`
