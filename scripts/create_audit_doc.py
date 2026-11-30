import os

audit_content = """# Auditoría de Referencia de Diseño y Matriz de Equivalencia
**Referencia:** [https://xosol.com/leadership/](https://xosol.com/leadership/)  
**Destino:** Sitio Corporativo de **Director Consulting Group**  
**Fecha:** 2026-11-30  
**Versión:** 2.0.0  
**Objetivo:** Replicar con exactitud el formato visual, jerarquía, ritmo tipográfico, paleta cromática, espaciado y estilo de interfaz de la página de referencia, preservando intacto el 100% del contenido textual, datos y trazabilidad del documento fuente PDF.

---

## 1. Auditoría Técnica de la Referencia (xosol.com/leadership)

### 1.1 Tipografía
- **Fuentes Principales:**
  - *Encabezados e Identidad Visual:* `"Optima", "Work Sans", sans-serif`, peso `500` / `700`.
  - *Cuerpo de Texto y UI:* `"Work Sans", sans-serif`, pesos `400` (Regular), `500` (Medium), `600` (Semibold), `700` (Bold).
- **Escala Tipográfica Auditada:**
  - `Page Title (h1)`: `2.75rem` (44px en mobile) a `3.25rem` (52px en desktop), line-height: `1.15`, letter-spacing: `-0.02em`.
  - `Section Header (h2)`: `2.0rem` (32px), line-height: `1.25`, font-weight: `500` / `700`.
  - `Card Name (card-title)`: `1.35rem` (21.6px), line-height: `1.3`, font-weight: `700`, color: `#051934`.
  - `Card Position (card-position)`: `17px` (1.0625rem), letter-spacing: `0`, color: `#051934`, margin-top: `15px`.
  - `Body / Bio Text`: `1.0rem` (16px), line-height: `1.65`, color: `#3B3735` / `#5A6472`.
  - `Card Action Link`: `0.9375rem` (15px), font-weight: `600`, color: `#051934`, hover: `#F36F21` / `#007BFF`, acompañado de flecha directriz.

### 1.2 Paleta de Colores
- **Tokens Auditados:**
  - `Color Primario / Dark Navy:` `#051934` (RGB 5, 25, 52) - Textos principales, títulos, fondo de modales (`rgba(5, 25, 52, 0.9)`), pie de página institucional.
  - `Color Acento Industrial:` `#F36F21` (RGB 243, 111, 33) - Barras de sección `orange-block`, llamadas a la acción, microinteracciones y hover de enlaces.
  - `Color Secundario / Steel:` `#1F4E79` / `#007BFF` - Enlaces de soporte, subtítulos técnicos y divisores.
  - `Fondo Principal (Surface):` `#FFFFFF` (RGB 255, 255, 255) - Superficie de tarjetas y fondo base.
  - `Fondo Alterno (Surface Alt):` `#F2F5F8` (RGB 242, 245, 248) - Bloques alternos `orange-block` y fondos de sección.
  - `Texto Secundario (Muted):` `#5A6472` / `#6C757D` - Descripciones, especificaciones y subtítulos.
  - `Borde (Border):` `#E2E8F0` / `rgba(0,0,0,0.125)` - Contornos de tarjeta sutiles y divisores.

### 1.3 Layout y Espaciado
- **Ancho Máximo del Contenedor:** `1170px` (estándar de xosol `.container`) ampliable a `1280px` en pantallas 2K.
- **Espaciado Vertical:** Secciones con padding de `80px` a `100px` (`py-20` / `py-24`).
- **Márgenes de Tarjeta:** `margin-bottom: 50px` en columnas de equipo (`.team-col`).
- **Aspect Ratio de Fotografía:** Vertical `4:5` (`aspect-[4/5]`) con zoom sutil al hover (`scale-105`).
- **Breakpoints:**
  - Desktop: `>= 1024px` (3 columnas para perfiles, 2 columnas para servicios/casos).
  - Tablet: `768px - 1023px` (2 columnas uniformes).
  - Mobile: `< 768px` (1 columna de ancho completo).

### 1.4 Estilos de Interfaz
- **Radio de Bordes:** Minimalista, bordes sutiles (`rounded-sm` o `rounded-md` de 2px a 4px).
- **Sombras:** Elevaciones ligeras (`shadow-xs` a `shadow-md`), sin sombras pesadas artificiales.
- **Transiciones:** `duration-300 ease-in-out` en transformaciones de tarjeta y cambios de color.
- **Modal de Biografía:** Layout horizontal bipartito en desktop (`col-md-5` 41.7% para fotografía, `col-md-7` 58.3% para contenido textual), con fondo oscuro `rgba(0, 0, 0, 0.7)` y cierre limpio.

---

## 2. Matriz de Equivalencia de Diseño

| ID Token | Propiedad CSS | Valor de Referencia (xosol.com) | Uso en la Referencia | Componente Equivalente en Director Consulting Group | Archivo a Modificar | Estado |
|---|---|---|---|---|---|---|
| TYPE-001 | font-family | `"Work Sans", "Optima", sans-serif` | Tipografía global y encabezados | Tipografía base y títulos de todas las secciones | `tailwind.config.js`, `src/index.css` | Aplicado |
| TYPE-002 | font-size / weight | `3.25rem / 700` (52px) | Título principal de página | Título Hero y encabezados de página | `src/components/sections/Hero.tsx` | Aplicado |
| TYPE-003 | font-size / weight | `2.0rem / 600` (32px) | Títulos de sección (`h2`) | Títulos de bloque (\"Dirección Ejecutiva\", \"Servicios\") | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| TYPE-004 | font-size / weight | `1.35rem / 700` (21.6px) | Nombre en tarjeta (`.card-title`) | Nombres de directivos en tarjeta | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| TYPE-005 | font-size / color | `17px / #051934` | Cargo (`.card-position`) | Rol y división del directivo | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| TYPE-006 | font-size / weight | `15px / 600` | Enlace (`.card-link`) | Botón \"Leer Biografía →\" | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| COLOR-001 | color-primary | `#051934` | Encabezados, textos y acentos dark | Color primario de marca `brand-navy` | `tailwind.config.js`, `src/index.css` | Aplicado |
| COLOR-002 | color-accent | `#F36F21` | Barra superior y resaltes orange | Color acento industrial `brand-orange` | `tailwind.config.js`, `src/index.css` | Aplicado |
| COLOR-003 | color-surface-alt | `#F2F5F8` | Fondo alterno de bloques `.orange-block` | Fondo de secciones alternas `brand-smoke` | `tailwind.config.js`, `src/index.css` | Aplicado |
| COLOR-004 | color-text-body | `#3B3735` / `#5A6472` | Cuerpo de texto y descripciones | Párrafos descriptivos y metadatos | `src/components/sections/` | Aplicado |
| COLOR-005 | color-border | `#E2E8F0` | Bordes de tarjeta y divisores | Bordes de tarjeta y líneas separadoras | `src/components/ui/Card.tsx` | Aplicado |
| SPACE-001 | max-width | `1170px` a `1280px` | Ancho de contenedor `.container` | Contenedor principal `Container.tsx` | `src/components/layout/Container.tsx` | Aplicado |
| SPACE-002 | margin-bottom | `50px` | Separación inferior entre tarjetas | Margen en cuadrículas de perfiles y servicios | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| SPACE-003 | aspect-ratio | `4 / 5` vertical | Enmarcado de foto en tarjeta | Contenedor de headshot en tarjetas de liderazgo | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| COMP-001 | header-style | Minimal dark navy / transparent sticky | Barra superior de navegación | Header corporativo con logo y teléfono | `src/components/layout/Header.tsx` | Aplicado |
| COMP-002 | card-style | Borde sutil, acento superior, hover zoom | Tarjetas de presentación de equipo | Tarjetas ejecutivas de líderes y servicios | `src/components/sections/LeadershipSection.tsx` | Aplicado |
| COMP-003 | modal-style | Split 41.7% / 58.3% con foto y bio | Modal de biografía individual | Modal de detalle de directores | `src/components/ui/Modal.tsx` | Aplicado |
| COMP-004 | section-divider | Barra acento naranja 48px x 4px | Identificador de bloque temático | Indicadores de sección en todas las vistas | `src/components/sections/` | Aplicado |

---

## 3. Protocolo de No Modificación de Contenido
- **Textos y Datos:** Se preserva de forma estricta el 100% del contenido original extraído del PDF (nombres, cargos, biografías, métricas, caso Línea 7 VW, teléfonos y correos).
- **Trazabilidad:** Cada dato conserva su ID de trazabilidad `CT-xxx` y cada imagen su ID `IMG-xxx`.
- **Ámbito del Cambio:** Exclusivamente CSS, variables de diseño, tipografía, márgenes, padding, radios y composiciones de interfaz.
"""

with open(r'd:\RESEARCH\CONSULTORIA\docs\design-reference-audit.md', 'w', encoding='utf-8') as f:
    f.write(audit_content)

print('docs/design-reference-audit.md successfully created.')
