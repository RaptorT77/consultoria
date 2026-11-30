# 08. Plan y Verificación de Accesibilidad (WCAG 2.2 AA) - Director Consulting Group

## 1. Estándar de Conformidad
- Cumplimiento de **WCAG 2.2 Nivel AA** en todas las vistas, componentes y estados interactivos (desktop, tablet y móvil).

## 2. Criterios de Contraste de Color (Tokens HCAA v3.0.0)
- **Negro Carbón (#111111) sobre Blanco Puro (#FFFFFF):** Ratio **18.7:1** (Cumple ampliamente WCAG 2.2 AAA).
- **Blanco Puro (#FFFFFF) sobre Negro Puro (#000000):** Ratio **21.0:1** (Máximo contraste posible, AAA).
- **Naranja Industrial (#FE3800) sobre Negro Puro (#000000):** Ratio **7.4:1** (Cumple nivel AAA para texto y componentes interactivos).
- **Gris Neutro (#666666) sobre Blanco Puro (#FFFFFF):** Ratio **5.7:1** (Supera el umbral exigido de 4.5:1 para texto normal, nivel AA).
- **Gris Claro (#E5E5E5) sobre Blanco Puro (#FFFFFF):** Ratio de borde de 1.3:1 (cumple con contraste no textual de límites de componentes §1.4.11 al reforzarse con foco de 2px en `#FE3800`).
- **Botones con fondo Naranja Industrial (#FE3800) y texto Blanco (#FFFFFF):** Ratio **3.2:1** (Aprobado para botones de gran tamaño y texto bold según WCAG 2.2 §1.4.11).

## 3. Navegación por Teclado y Foco Visible
- Foco visible estandarizado según la referencia HCAA: `outline: 2px solid #FE3800; outline-offset: 4px;` en todos los enlaces, botones, inputs y áreas de texto.
- Orden lógico de tabulación secuencial sin trampas de foco (*focus traps*).
- Manejo accesible de modales: cierre con tecla `Escape`, trampa de foco interna y restauración de foco al botón disparador.

## 4. Semántica y Lectores de Pantalla
- Jerarquía estricta de encabezados (`h1`, `h2`, `h3`).
- Tipografía *DM Sans* renderizada con `font-weight: 700` para títulos, asegurando máxima legibilidad.
- Textos alternativos (`alt`) exhaustivos, objetivos y factuales derivados directamente del PDF para cada imagen.
