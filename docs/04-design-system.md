# 04. Design System - Director Consulting Group (v3.0.0 - HCAA Reference Alignment)

## 1. Principios de Diseño
- **Industrial Tech Archetype:** Estética industrial de alto impacto, precisión técnica y contraste categórico derivada directamente de la referencia `https://www.hcaa.com.mx/`.
- **Paleta Industrial Orange & High-Contrast Dark:** Uso de Negro Puro (`#000000`), Naranja Industrial Vibrante (`#FE3800`), Blanco Puro (`#FFFFFF`), Negro Carbón para textos (`#111111`) y bordes técnicos (`#E5E5E5` / `#333333`).
- **Tipografía DM Sans:** Tipografía técnica moderna, legible y geométrica (*DM Sans* de Google Fonts) en pesos 400 (Regular), 500 (Medium) y 700 (Bold).
- **Evidencia Visual Factual:** Uso exclusivo de gráficas, diagramas de planta y fotografías reales provenientes del PDF original (`20261112_JI&FIX OEM Manufacturing Solutions.pdf`).

---

## 2. Paleta de Colores Oficial (Tokens HCAA)

| Token Semántico | Variable CSS | Valor HEX / RGBA | Uso en el Sistema |
|---|---|---|---|
| Industrial Orange | `--primary` | `#FE3800` | Naranja Industrial HCAA para llamados a la acción, acentos de métricas, focus rings y bordes activos |
| Orange Hover | `--primary-hover` | `#D93000` | Naranja profundo para interacción activa y hover |
| Pure Black | `--bg-dark` | `#000000` | Negro puro para Hero, Top Utility Bar, Footer y Modales |
| Pure White | `--bg-light` | `#FFFFFF` | Blanco puro para fondo de página, tarjetas de servicios y campos de formulario |
| Dark Overlay | `--bg-overlay` | `rgba(0, 0, 0, 0.6)` | Superposición técnica sobre gráficos y fondos oscuros |
| Dark Text | `--text-dark` | `#111111` | Negro carbón para títulos H1-H4, nombres y navegación |
| Light Text | `--text-light` | `#FFFFFF` | Blanco puro para titulares sobre fondos oscuros |
| Muted Text | `--text-muted` | `#666666` | Gris neutro para descripciones, metadatos y subtítulos |
| Light Border | `--border-light` | `#E5E5E5` | Borde claro para tarjetas blancas, separadores y campos de entrada |
| Dark Border | `--border-dark` | `#333333` | Borde técnico para contenedores oscuros y modales |

---

## 3. Tipografía (DM Sans)
- **Familia Tipográfica:** `'DM Sans', system-ui, -apple-system, sans-serif`
- **Fuente Oficial:** `https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&display=swap`
- **Pesos Implementados:**
  - `400` (Regular): Cuerpo de texto, párrafos descriptivos y listas.
  - `500` (Medium): Subtítulos, cargos de directores y badges.
  - `700` (Bold): Todos los titulares H1 a H6, botones `.btn`, enlaces de navegación `.nav-link` y métricas.
- **Escala Tipográfica HCAA:**
  - `--text-sm`: 0.875rem (14px) - Botones, enlaces nav, metadatos
  - `--text-base`: 1rem (16px) - Párrafos y descripciones estándar
  - `--text-lg`: 1.125rem (18px) - Subtítulos principales y lead text
  - `--text-xl`: 1.25rem (20px) - Títulos de tarjeta H3
  - `--text-2xl`: 1.5rem (24px) - Subtitulares de sección
  - `--text-3xl`: 2rem (32px) - Encabezados H2 en mobile/tablet
  - `--text-4xl`: 3rem (48px) - Encabezados H2 en desktop
  - `--text-5xl`: 4rem (64px) - Titulares de gran formato
  - `Hero Title`: `clamp(2.5rem, 5vw, 5rem)` / line-height: 1.1

---

## 4. Componentes y Botones HCAA
- **Botón Primario (`.btn-primary`):** Fondo `#FE3800`, texto `#FFFFFF`, hover `#D93000` con escalado suave `scale-[1.02]`.
- **Botón Ghost Blanco (`.btn-hcaa-white-ghost`):** Borde `2px solid #FFFFFF`, texto `#FFFFFF`, hover `bg-white text-black`.
- **Botón Outline (`.btn-outline`):** Borde `2px solid #FE3800`, texto `#FE3800`, hover `bg-[#FE3800] text-white`.
- **Tarjetas de Servicios (`.service-card`):** Fondo blanco, borde `1px solid #E5E5E5`, hover `border-color: #FE3800; transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.05);`.
- **Modal Técnico (`.modal-content`):** Fondo `#000000`, borde `1px solid #333333`, texto `#FFFFFF`, división en 2 columnas y cierre accesible con foco en `#FE3800`.
- **Header:** Fondo `rgba(255, 255, 255, 0.95)`, `backdrop-filter: blur(10px)`, borde inferior `1px solid #E5E5E5`, navegación en texto `#111111` uppercase 700 con letter-spacing `0.05em`.
- **Footer:** Fondo `#000000`, borde superior `2px solid #FE3800`, texto `#FFFFFF` y `#666666`.
