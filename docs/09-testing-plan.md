# 09. Plan Integral de Pruebas - Director Consulting Group

## 1. Matriz de Pruebas
| Tipo de Prueba | Herramienta / Método | Alcance | Criterio de Aprobación |
|---|---|---|---|
| Unitarias | Vitest / Testing Library | Componentes UI (Button, Card, Badge, Modal) | 100% pruebas aprobadas sin regresiones |
| Integración | Vitest / React Testing Library | Flujo de formulario de contacto y modales | Validación de campos y mensaje de éxito |
| Accesibilidad | Axe-core / Pa11y / WCAG 2.2 | Todas las secciones y modales | Ratios de contraste > 4.5:1, foco visible |
| Rendimiento | Lighthouse CI / Vite Analyzer | Home y secciones | Puntuación > 95 en Performance, SEO, Accesibilidad |
| Integridad de Imágenes | Script de verificación de activos | Carpeta `/public/images/` vs Matriz Visual | 100% de imágenes presentes con origen en PDF |
| Trazabilidad de Contenido | Auditoría documental | Textos del sitio vs `13-content-traceability-matrix.md` | Cero discrepancias o datos inventados |
| Responsividad Multi-dispositivo | Viewport Testing (Chrome DevTools / Puppeteer) | Laptop (1440px), Tablet (768px), Móvil (375px) | Layout sin desbordamiento horizontal (`overflow-x`) |

## 2. Casos de Prueba Críticos
- **TC-01:** Verificación de envío de formulario con validación de campos obligatorios (Nombre, Empresa, Correo, Mensaje).
- **TC-02:** Verificación de modal de biografía de directores con layout asimétrico 5/7, datos trazables y botón de cierre accesible (`Escape` y click en backdrop).
- **TC-03:** Verificación de navegación responsiva (apertura y cierre de menú hamburguesa móvil con teclado y toque).
- **TC-04:** Verificación de proporción de aspecto 4:5 y barra de acento superior al hover en tarjetas de liderazgo.
- **TC-05:** Verificación de persistencia de todos los datos técnicos y biografías derivadas del PDF fuente.
