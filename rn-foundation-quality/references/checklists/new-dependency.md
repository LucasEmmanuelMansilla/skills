# Checklist — Nueva dependencia

- [ ] ¿Existe solución con deps actuales?
- [ ] Licencia compatible
- [ ] Tamaño bundle estimado
- [ ] Soporte iOS + Android
- [ ] Compatible RN 0.80.x
- [ ] ADR si cambia arquitectura
- [ ] `.npmrc` si es registry privado
- [ ] Documentado en `docs/dependency-strategy.md`
- [ ] Probado en debug + release build
- [ ] Sin duplicar función (ej. segundo HTTP client)

## Prohibido sin excepción ADR

- Segundo state manager
- Segunda librería de navegación
- ORM / SQLite sin caso de uso offline claro
