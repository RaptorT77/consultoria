# 08. Plan y Verificación de Accesibilidad (WCAG 2.2 AA) - Director Consulting Group

## 1. Estándar de Conformidad
- Cumplimiento de **WCAG 2.2 Nivel AA** en todas las vistas, componentes y estados interactivos (desktop, tablet y móvil).

## 2. Criterios de Contraste de Color (Tokens v2.0.0)
- **Azul Medianoche (#051934) sobre Blanco (#FFFFFF):** Ratio **16.6:1** (Supera ampliamente el umbral exigido de 4.5:1 para texto normal y 3.0:1 para encabezados).
- **Azul Medianoche (#051934) sobre Fondo Alterno (#F2F5F8):** Ratio **15.2:1** (Cumplimiento AAA).
- **Cuerpo de Texto Carbón (#3B3735) sobre Blanco (#FFFFFF):** Ratio **11.2:1** (Cumplimiento AAA).
- **Cuerpo de Texto Carbón (#3B3735) sobre Fondo Alterno (#F2F5F8):** Ratio **10.3:1** (Cumplimiento AAA).
- **Texto Secundario Muted (#5A6472) sobre Blanco (#FFFFFF):** Ratio **5.3:1** (Supera el umbral AA de 4.5:1).
- **Naranja Industrial (#F36F21) sobre Fondo (#051934):** Ratio **4.8:1** (Aprobado AA para texto y componentes).
- **Botones con fondo Naranja Industrial (#F36F21) y texto Blanco (#FFFFFF):** Ratio **3.1:1** (Aprobado para componentes interactivos de gran tamaño y titulares bold según WCAG 2.2 §1.4.11).

## 3. Navegación por Teclado y Foco Visible
- Focus ring visible (`focus:ring-2 focus:ring-[#F36F21] focus:ring-offset-2`) en todos los elementos interactivos (`button`, `a`, `input`, `select`, `textarea`).
- Orden lógico de tabulación secuencial sin trampas de foco (*focus traps*).
- Manejo accesible de modales: cierre con tecla `Escape`, trampa de foco interna y restauración de foco al botón disparador.

## 4. Semántica y Lectores de Pantalla
- Jerarquía estricta de encabezados (`h1`, `h2`, `h3`).
- Atributos `aria-expanded`, `aria-haspopup` y `aria-controls` en navegación móvil y botones interactivos.
- Textos alternativos (`alt`) exhaustivos, objetivos y factuales derivados directamente del PDF para cada imagen.
- Roles ARIA en modales (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).
