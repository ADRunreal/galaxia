# 📜 Constitución del Atlas Cósmico Total

> Este documento es la ley suprema del proyecto. Ningún PR se mergea si viola alguno de estos principios. Cada principio tiene un label obligatorio en PRs que lo afectan.

**Versión:** 1.0.0
**Fecha de ratificación:** 2026-11-27
**Idiomas:** Español (principal), English (secondary)

---

## Principio 1 — Procedencia obligatoria

> Ningún objeto existe en el atlas sin `fuente`, `fecha del dato`, `incertidumbre` y `nivel de confianza`. Un objeto sin fuente es un bug, no una feature.

**Cumplimiento:**
- Todo objeto en `data/` valida contra `schema/cosmic-object.schema.json`.
- El campo `provenance.sources` es obligatorio y con `minItems: 1`.
- Cada fuente incluye `dataset`, `date`, `instrument` y (si aplica) `doi`/`url`.
- El panel de UI muestra la procedencia al hacer clic en cualquier objeto.

**Incumplimiento (ejemplos):**
- Añadir un objeto "porque se ve bonito" sin fuente.
- Usar una fuente sin fecha ni instrumento.
- Ocultar la incertidumbre al usuario.

**Label PR:** `principle:provenance`

---

## Principio 2 — Honestidad de escala

> El atlas distingue siempre entre *escala real* y *escala didáctica*, y lo hace visible al usuario en todo momento.

**Cumplimiento:**
- Indicador permanente "1 px ≈ X m" en la UI.
- Modo explícito "escala real" vs "escala didáctica" con etiqueta visible.
- Las distancias entre capas se muestran con unidad y orden de magnitud.

**Incumplimiento (ejemplos):**
- Mostrar el Sistema Solar a escala real sin advertir que los planetas serían invisibles.
- Ocultar el indicador de escala en mobile.

**Label PR:** `principle:scale`

---

## Principio 3 — Frontera del conocimiento

> El atlas muestra explícitamente dónde termina lo que sabemos: borde observable, límites de detección, materia/energía oscura como incógnitas etiquetadas.

**Cumplimiento:**
- Campo `confidence.is_unknown: true` para incógnitas.
- Capa visual "frontera del conocimiento" activable.
- Panel educativo que explica qué no sabemos y por qué.

**Incumplimiento (ejemplos):**
- Presentar materia oscura como hecho visual sin etiqueta.
- Ocultar la incertidumbre en distancias cosmológicas.

**Label PR:** `principle:frontier`

---

## Principio 4 — Reproducibilidad

> Cualquier vista compartible incluye `dataset_version`, `epoch` y `tiempo_simulado`. Ciencia citable, no captura de pantalla.

**Cumplimiento:**
- URL compartible con `?target=&scale=&epoch=&t=&dataset_version=`.
- `dataset_version` en `provenance.dataset_version` y en la URL.
- Panel de compartir muestra la cadena reproducible completa.

**Incumplimiento (ejemplos):**
- Compartir una vista sin versión de dataset.
- Cambiar dataset sin bumpear versión.

**Label PR:** `principle:reproducibility`

---

## Principio 5 — Degradación elegante

> El mismo código funciona en un móvil de gama baja (WebGL2, LOD mínimo) y en un equipo con WebGPU (máximo detalle). Sin ramas de código divergentes.

**Cumplimiento:**
- Detección de capacidades (`WebGPU` → fallback `WebGL2`).
- LOD por capa con umbrales documentados.
- Tests en dispositivos de gama baja (emulación en Playwright).

**Incumplimiento (ejemplos):**
- Feature solo-WebGPU sin fallback.
- LOD que revienta la memoria en móvil.

**Label PR:** `principle:degradation`

---

## Enmiendas

Cualquier cambio a esta constitución requiere:
1. RFC en `docs/rfc/`.
2. Discusión pública ≥ 7 días.
3. Aprobación de maintainers.
4. Bump de versión (semver).

---

## Licencia

Esta constitución se comparte bajo CC BY-SA 4.0.
