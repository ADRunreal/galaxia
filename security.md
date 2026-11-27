# Política de Seguridad

## Versiones soportadas

| Versión | Soportada |
|---------|-----------|
| 0.x     | ✅        |

## Reportar una vulnerabilidad

**No abras un issue público.** Envía un email a: security@atlas-cosmico.dev (placeholder).

Incluye:
- Descripción del problema.
- Pasos para reproducir.
- Impacto estimado.
- (Opcional) Parche sugerido.

Responderemos en ≤ 72h. Si es crítico, publicaremos un advisory y un parche en ≤ 7 días.

## Alcance

- Código del repositorio.
- Dependencias (usamos `npm audit` en CI).
- Service worker y PWA.

Fuera de alcance:
- Datasets de terceros (reportar upstream).
- Ataques de denegación de servicio a servicios externos.
