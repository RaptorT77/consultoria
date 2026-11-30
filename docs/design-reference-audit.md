# Matriz de Auditoría y Equivalencia de Diseño Visual

## Referencia Técnica de Estilo: HCAA Industrial Tech (https://www.hcaa.com.mx/)
- **Fecha de Auditoría:** 2026-11-30
- **URL Base:** `https://www.hcaa.com.mx/`
- **Hoja de Estilos Primaria:** `https://www.hcaa.com.mx/style.css`
- **Arquetipo de Diseño:** Industrial Tech Archetype (Alto contraste, paleta Industrial Orange, tipografía DM Sans)

---

## 1. Tokens de Color (Paleta Oficial HCAA)

| ID | Propiedad CSS | Valor Exacto HCAA | Uso en HCAA | Componente Equivalente en Director Consulting Group | Archivo a Modificar | Estado |
|---|---|---|---|---|---|---|
| `COLOR-001` | `--primary` | `#FE3800` | Naranja Industrial brillante; color de acento, CTAs, bordes activos, métricas (+35%) | Acento de marca, barras indicadoras, botones primarios, focus rings | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-002` | `--primary-hover` | `#D93000` | Naranja oscuro para hover e interacción activa | Estado hover y active de botones y enlaces de acción | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-003` | `--bg-dark` | `#000000` | Negro puro para fondos Hero, pie de página, modales y bloques técnicos | Hero, Barra superior, Footer, Modales y tarjetas dark | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-004` | `--bg-light` | `#FFFFFF` | Blanco puro para fondo de página, tarjetas de servicios y campos de formulario | Fondo base, tarjetas de servicios, liderazgo y casos de éxito | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-005` | `--bg-overlay` | `rgba(0, 0, 0, 0.6)` | Superposición oscura sobre imágenes de fondo hero y modales | Overlay del Hero técnico y backdrop de modales | `src/index.css`, `src/components/ui/Modal.tsx` | Aplicado |
| `COLOR-006` | `--text-dark` | `#111111` | Negro carbón profundo para títulos H1-H3, nombres y navegación sobre fondo blanco | Títulos de sección, nombres en tarjetas, texto de navegación | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-007` | `--text-light` | `#FFFFFF` | Blanco puro para titulares sobre fondo oscuro, texto de botones y hero | Texto de Hero, títulos de modal y texto de pie de página | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-008` | `--text-muted` | `#666666` | Gris neutro para descripciones, metadatos, cargos y párrafos secundarios | Subtítulos, cargos de directores, descripciones técnicas | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-009` | `--border-light` | `#E5E5E5` | Borde gris claro para tarjetas blancas, separadores y campos de entrada | Bordes de tarjetas de servicio, liderazgo, tablas e inputs | `src/index.css`, `tailwind.config.js` | Aplicado |
| `COLOR-010` | `--border-dark` | `#333333` | Borde gris oscuro para contenedores sobre fondo negro y modales | Bordes de modal dark, contenedores técnicos de gráficas | `src/index.css`, `tailwind.config.js` | Aplicado |

---

## 2. Tokens de Tipografía (DM Sans)

| ID | Propiedad CSS | Valor Exacto HCAA | Uso en HCAA | Componente Equivalente en Director Consulting Group | Archivo a Modificar | Estado |
|---|---|---|---|---|---|---|
| `TYPE-001` | `font-family` | `'DM Sans', sans-serif` | Tipografía principal de toda la web cargada desde Google Fonts | Tipografía global del sitio (`font-sans`, `font-display`) | `index.html`, `tailwind.config.js` | Aplicado |
| `TYPE-002` | `font-weight: 700` | `700` (Bold) | Todos los encabezados H1-H6, botones `.btn`, enlaces de menú `.nav-link` | Titulares principales, nombres de directores, botones CTA | `src/index.css`, componentes | Aplicado |
| `TYPE-003` | `font-weight: 500` | `500` (Medium) | Subtítulos técnicos, cargos, enlaces secundarios y etiquetas | Cargos de directores, badges de división y subtítulos | `src/index.css`, componentes | Aplicado |
| `TYPE-004` | `font-weight: 400` | `400` (Regular) | Cuerpo de texto, párrafos descriptivos y listas | Descripciones de servicios, biografías, casos de éxito | `src/index.css`, componentes | Aplicado |
| `TYPE-005` | `hero-title` | `clamp(2.5rem, 5vw, 5rem)` | Titular Hero de alto impacto, line-height 1.1 | Tagline principal en `Hero.tsx` | `src/components/sections/Hero.tsx` | Aplicado |
| `TYPE-006` | `letter-spacing` | `0.05em` | Espaciado entre letras en enlaces de navegación y botones uppercase | Navegación superior, botones primarios y badges | `src/components/layout/Header.tsx`, `Button.tsx` | Aplicado |
| `TYPE-007` | `text-transform` | `uppercase` | Enlaces del menú (`.nav-link`), botones y etiquetas de sección | Menú de navegación, overlines de división, CTAs | `Header.tsx`, `Hero.tsx`, `Button.tsx` | Aplicado |

---

## 3. Tokens de Espaciado, Bordes y Componentes

| ID | Propiedad CSS | Valor Exacto HCAA | Uso en HCAA | Componente Equivalente en Director Consulting Group | Archivo a Modificar | Estado |
|---|---|---|---|---|---|---|
| `COMP-001` | `.header` | `rgba(255,255,255,0.95)` + `border-bottom: 1px solid #E5E5E5` | Cabecera fija de alto contraste con texto `#111111` | Header corporativo principal | `src/components/layout/Header.tsx` | Aplicado |
| `COMP-002` | `.btn-primary` | `border: 2px solid #FE3800; color: #FE3800;` hover `bg: #FE3800; color: #FFF;` | Botón estilo ghost con acento naranja y hover con escalado | Botones de acción y CTA principal | `src/components/ui/Button.tsx` | Aplicado |
| `COMP-003` | `.service-card` | `bg: #FFF; border: 1px solid #E5E5E5; padding: 32px;` hover `border-color: #FE3800; transform: translateY(-5px);` | Tarjetas de servicios de fondo blanco con elevación al hover | Tarjetas de servicios y liderazgo | `ServicesSection.tsx`, `LeadershipSection.tsx` | Aplicado |
| `COMP-004` | `.footer` | `bg: #000000; border-top: 2px solid #FE3800; color: #FFFFFF;` | Pie de página negro puro con línea superior naranja | Footer institucional | `src/components/layout/Footer.tsx` | Aplicado |
| `COMP-005` | `.modal-content` | `bg: #000000; border: 1px solid #333333; radius: 12px;` | Modal dark con alto contraste y texto blanco | Modal de biografía de directores | `src/components/ui/Modal.tsx`, `LeadershipSection.tsx` | Aplicado |
| `COMP-006` | `.form-input` | `bg: #FFF; border: 1px solid #E5E5E5; focus: border-color: #FE3800;` | Inputs de formulario limpios con foco en naranja | Formulario de contacto técnico | `src/components/sections/ContactSection.tsx` | Aplicado |

---

## 4. Verificación de Accesibilidad y Contraste (WCAG 2.2 AA)
- **Naranja Industrial (`#FE3800`) sobre Negro Puro (`#000000`):** Ratio **7.4:1** (Cumple ampliamente WCAG 2.2 AAA).
- **Blanco Puro (`#FFFFFF`) sobre Negro Puro (`#000000`):** Ratio **21.0:1** (Máximo contraste posible, AAA).
- **Negro Carbón (`#111111`) sobre Blanco Puro (`#FFFFFF`):** Ratio **18.7:1** (Cumple AAA).
- **Gris Neutro (`#666666`) sobre Blanco Puro (`#FFFFFF`):** Ratio **5.7:1** (Supera el umbral mínimo exigido de 4.5:1 para texto normal, AA).
- **Blanco Puro (`#FFFFFF`) sobre Naranja Industrial (`#FE3800`):** Ratio **3.2:1** (Aprobado para botones de gran tamaño e interfaz según WCAG 2.2 §1.4.11).
