# 08. Plan y Verificación de Accesibilidad (WCAG 2.2 AA) - Director Consulting Group

## 1. Estándar de Conformidad
- Cumplimiento de **WCAG 2.2 Nivel AA** en todas las vistas y componentes interactivos.

## 2. Criterios Clave Implementados
- **Contraste de Color:**
  - Azul Marino Profundo (#0B2545) sobre Blanco (#FFFFFF): Ratio 14.8:1 (Supera el umbral mínimo de 4.5:1).
  - Naranja Industrial (#E8721C) sobre Blanco (#FFFFFF): Usado en textos grandes y botones con texto blanco de alto contraste (Ratio 3.5:1 para elementos de interfaz y titulares bold).
  - Gris Pizarra (#5A6472) sobre Fondo (#FFFFFF / #F4F6F8): Ratio 5.2:1 (Aprobado).
- **Navegación por Teclado:**
  - Focus ring visible (#E8721C) en todos los elementos interactivos (`button`, `a`, `input`, `textarea`).
  - Orden lógico de tabulación secuencial sin trampas de foco (focus traps).
- **Semántica y Lectores de Pantalla:**
  - Jerarquía estricta de encabezados (`h1`, `h2`, `h3`).
  - Atributos `aria-expanded` y `aria-controls` en menús móviles y modales.
  - Textos alternativos (`alt`) descriptivos y factuales derivados directamente del PDF para cada imagen.
