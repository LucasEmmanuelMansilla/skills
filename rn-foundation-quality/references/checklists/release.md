# Checklist — Release

## Pre-release

- [ ] Versión bump en package.json / Fastlane
- [ ] CHANGELOG actualizado
- [ ] QA sign-off en staging
- [ ] E2E smoke pass
- [ ] SonarQube sin blockers nuevos

## Build

- [ ] Android variant correcto (developmentDebug vs release)
- [ ] iOS scheme correcto (QA vs Prod plist)
- [ ] CodePush bundle si aplica

## Post-release

- [ ] Monitorear Crashlytics / Dynatrace 24h
- [ ] Rollback plan documentado

## JuntosPlus específico

- Azure Pipelines: `qa`, `staging` triggers
- Fastlane: `build_apk`, TestFlight lanes
