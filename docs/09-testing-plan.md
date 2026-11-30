# 09. Plan Integral de Pruebas - Director Consulting Group

## 1. Matriz de Pruebas
| Tipo de Prueba | Herramienta / Método | Alcance | Criterio de Aprobación |
|---|---|---|---|
| Unitarias | Vitest / Testing Library | Componentes UI (Button, Card, Badge, Modal) | 100% pruebas aprobadas sin regresiones |
| Integración | Vitest / React Testing Library | Flujo de formulario de contacto y modales | Validación de campos y mensaje de éxito |
| Accesibilidad | Axe-core / Pa11y | Todas las secciones y modales | Cero violaciones críticas o serias |
| Rendimiento | Lighthouse CI | Home y secciones | Puntuación > 95 en todos los rubros |
| Integridad de Imágenes | Script de verificación de activos | Carpeta `/public/images/` vs Matriz Visual | 100% de imágenes presentes con origen en PDF |
| Trazabilidad de Contenido | Auditoría documental | Textos del sitio vs `13-content-traceability-matrix.md` | Ninguna discrepancia o dato inventado |

## 2. Casos de Prueba Críticos
- **TC-01:** Verificación de envío de formulario con validación de campos obligatorios (Nombre, Empresa, Correo, Mensaje).
- **TC-02:** Verificación de modal de biografía de directores con datos trazables y botón de cierre accesible.
- **TC-03:** Verificación de navegación responsiva (apertura y cierre de menú hamburguesa móvil con teclado y toque).
