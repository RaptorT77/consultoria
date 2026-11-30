# Guía de Contribución - Director Consulting Group

## 1. Principio Fundamental de Trazabilidad
Cualquier modificación o adición de contenido a este proyecto debe satisfacer la regla de **trazabilidad documental estricta**:
1. No se permite inventar servicios, cifras, clientes, personas, alianzas ni testimonios.
2. Todo dato nuevo debe provenir de un anexo o versión aprobada del PDF de especificación técnica.
3. Cada cambio debe registrarse en `docs/13-content-traceability-matrix.md` con su correspondiente ID `CT-xxx`.

## 2. Reglas de Recursos Visuales
1. No se aceptan imágenes de bancos de stock (Unsplash, Shutterstock, etc.) ni generadas por IA.
2. Las imágenes deben ser extraídas del PDF fuente mediante los scripts en `/scripts/` y documentadas en `docs/15-image-and-asset-traceability-matrix.md` con ID `IMG-xxx`.

## 3. Flujo de Desarrollo
1. Crear una rama descriptiva siguiendo convenciones:
   - `feat/nombre-de-funcionalidad`
   - `fix/correccion-de-defecto`
   - `docs/actualizacion-documental`
   - `accessibility/mejora-wcag`
2. Ejecutar `npm run typecheck` y `npm run test` antes de solicitar revisión.
3. Asegurar que no se introduzcan advertencias de accesibilidad ni fallos de contraste.
