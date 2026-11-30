# 11. Runbook de Mantenimiento y Operación - Director Consulting Group

## 1. Procedimiento de Actualización de Contenido
- Cualquier cambio de texto debe registrarse previamente en `13-content-traceability-matrix.md` con su correspondiente referencia al PDF.
- Los placeholders editables (`[Agregar información...]`) deben sustituirse únicamente cuando se reciba un anexo técnico oficial emitido por la dirección de la consultora.

## 2. Procedimiento de Actualización de Recursos Visuales
- No está permitido agregar imágenes de bancos externos.
- Si se emite una nueva versión del PDF institucional, ejecutar el extractor de imágenes en `/scripts/` y actualizar la matriz `15-image-and-asset-traceability-matrix.md`.

## 3. Auditoría Trimestral de Seguridad y Accesibilidad
- Ejecutar `npm audit` para revisión de dependencias vulnerables.
- Validar accesibilidad con herramientas automatizadas (`axe-core`) y lector de pantalla NVDA.
