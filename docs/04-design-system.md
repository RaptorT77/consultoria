# 04. Design System - Director Consulting Group (v2.0.0 - Xosol Reference Alignment)

## 1. Principios de Diseño
- **Rigor Técnico y Ejecutivo:** Tipografía limpia (*Work Sans*) y proporciones de grid estructuradas (ancho contenedor de 1170px) que transmiten precisión de ingeniería de clase mundial.
- **Sobriedad Corporativa y Alto Contraste:** Paleta contrastante inspirada en la arquitectura de marca de Xosol Leadership, con azul profundo casi medianoche (`#051934`), fondo alterno gris azulado (`#F2F5F8`) y acento vibrante naranja industrial (`#F36F21`).
- **Jerarquía y Ritmo Visual:** Tarjetas verticales con proporción de retrato 4:5, barra de acento superior al hover, enlaces de acción limpios con flecha SVG (`Leer Biografía →`), y modales asimétricos con división de 5/12 para fotografía y 7/12 para biografía técnica.
- **Evidencia Visual Factual:** Uso exclusivo de gráficas, diagramas de planta y fotografías reales provenientes del PDF original.

---

## 2. Paleta de Colores Oficial (Tokens Semánticos)

| Token Semántico | Valor HEX | Uso en el Sistema |
|---|---|---|
| `--color-primary` | `#051934` | Azul profundo institucional para encabezados, fondos dark, navegación y footer |
| `--color-accent` | `#F36F21` | Naranja industrial Xosol para barras de acento, métricas clave, CTAs y estados hover |
| `--color-accent-hover` | `#D8590E` | Tono naranja oscuro para interacción activa y hover de botones |
| `--color-surface` | `#FFFFFF` | Superficies principales de tarjetas, modales y bloques limpios |
| `--color-surface-alt` | `#F2F5F8` | Gris azulado tenue para fondos alternos de secciones y barras de credibilidad |
| `--color-text-primary` | `#051934` | Color principal para títulos H1, H2, H3 y nombres de directores |
| `--color-text-body` | `#3B3735` | Gris carbón cálido para cuerpo de texto y descripciones |
| `--color-text-muted` | `#5A6472` | Gris slate para cargos, metadatos, subtítulos y badges |
| `--color-border` | `#E2E8F0` | Bordes limpios y sutiles de tarjetas, campos de formulario e inputs |

---

## 3. Tipografía (Work Sans)
- **Familia Tipográfica:** `'Work Sans', system-ui, -apple-system, sans-serif`
- **Pesos Implementados:**
  - `300` (Light) para contrastes sutiles.
  - `400` (Regular) para párrafos y cuerpo de texto.
  - `500` (Medium) para subtítulos y navegación.
  - `600` (Semibold) para cargos y subencabezados.
  - `700` (Bold) para nombres de directores, métricas y títulos principales.
  - `800 / 900` (ExtraBold/Black) para el logotipo textual y titulares display.
- **Escala Tipográfica:**
  - `Display / H1`: 3.0rem - 3.25rem (48px - 52px) / line-height: 1.15
  - `H2 (Secciones)`: 2.0rem - 2.25rem (32px - 36px) / line-height: 1.25 / font-weight: 700
  - `H3 (Nombres en Tarjeta)`: 1.35rem - 1.45rem (22px - 24px) / line-height: 1.3 / font-weight: 700 / color: `#051934`
  - `Cargos (Tarjetas)`: 1.0625rem (17px) / line-height: 1.4 / font-weight: 500 / color: `#5A6472`
  - `Body`: 1.0rem (16px) / line-height: 1.6 / color: `#3B3735`
  - `Acciones / Enlaces`: 0.9375rem (15px) / font-weight: 600 / color: `#051934` con hover `#F36F21`

---

## 4. Grid, Layout y Espaciado
- **Ancho Máximo del Contenedor (`max-w-xosol`):** `1170px` centrado con márgenes responsive (`px-4 sm:px-6 lg:px-8`).
- **Padding Vertical de Secciones:** `py-16 md:py-24` para ritmo vertical pausado y limpio.
- **Gutter de Columnas:** `gap-8` (32px) en desktop y tablet, `gap-6` en móvil.
- **Breakpoints:**
  - `sm`: 640px (Móvil grande)
  - `md`: 768px (Tablet portrait)
  - `lg`: 1024px (Tablet landscape / Laptop estándar)
  - `xl`: 1280px (Desktop amplio)

---

## 5. Componentes UI Específicos

### Tarjetas de Perfil (Leadership Cards)
- Proporción de fotografía: `aspect-[4/5]` retrato vertical con `object-cover`.
- Efecto hover: Zoom suave de imagen (`scale-105 transition-transform duration-500`).
- Barra de acento: Línea superior oculta que se despliega en hover con el color naranja `#F36F21`.
- Bloque de contenido: Fondo blanco, padding `p-6`, nombre en `text-xl font-bold text-brand-navy`, cargo en `text-[17px] text-gray-500`.
- Enlace de acción inferior: `Leer Biografía →` alineado a la izquierda con animación de flecha al hover.

### Modal de Biografía
- Backdrop: `#051934` con 80% de opacidad y `backdrop-blur-sm`.
- Contenedor: `max-w-4xl` centrado, bordes sutiles `border border-gray-200`, `rounded-sm`.
- Layout Asimétrico 5/7:
  - Columna izquierda (5/12): Fotografía en retrato con pie de foto institucional.
  - Columna derecha (7/12): Nombre, cargo en naranja `#F36F21`, texto biográfico completo del PDF, especialidades técnicas y trazabilidad documental.

### Secciones Alternas
- Fondo `#F2F5F8` para Metodología, Casos de Estudio y Formulario de Contacto.
- Separación visual mediante contrastes de superficie sin necesidad de líneas divisorias gruesas.
