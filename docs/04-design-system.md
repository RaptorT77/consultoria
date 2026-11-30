# 04. Design System - Director Consulting Group

## 1. Principios de Diseño
- **Rigor Técnico:** Tipografía limpia y proporciones estructuradas que transmiten precisión de ingeniería.
- **Sobriedad Corporativa:** Paleta contrastante, sin degradados estridentes ni efectos superfluos.
- **Evidencia Visual Factual:** Uso exclusivo de gráficas, diagramas de planta y fotografías reales provenientes del PDF.

## 2. Paleta de Colores
- **Azul Marino Profundo (Primario):** `#0B2545` (RGB 11, 37, 69) - Fondos hero, encabezados institucionales, botones primarios.
- **Azul Acero (Secundario):** `#1F4E79` (RGB 31, 78, 121) - Tarjetas técnicas, hover de navegación, bordes destacados.
- **Naranja Industrial (Acento/CTA):** `#E8721C` (RGB 232, 114, 28) - Llamados a la acción prioritarios, métricas destacadas (+35%), alertas de productividad.
- **Gris Humo (Fondo Alterno):** `#F4F6F8` (RGB 244, 246, 248) - Secciones alternas para descanso visual.
- **Gris Pizarra (Texto Secundario):** `#5A6472` (RGB 90, 100, 114) - Párrafos descriptivos, metadatos y etiquetas.
- **Blanco Puro (Base):** `#FFFFFF` (RGB 255, 255, 255) - Fondos de tarjetas, superficies modales y contraste.

## 3. Tipografía
- **Fuente Principal (UI & Cuerpo):** Inter / System Sans-Serif (`font-sans`), pesos 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold).
- **Titulares Principales:** Inter Bold / Display Sans, con tracking ajustado (-0.02em) para densidad ejecutiva.
- **Escala Tipográfica:**
  - `Display / H1`: 3.0rem (48px) / line-height: 1.15
  - `H2 (Secciones)`: 2.25rem (36px) / line-height: 1.25
  - `H3 (Tarjetas)`: 1.35rem (22px) / line-height: 1.35
  - `Body`: 1.0rem (16px) / line-height: 1.6
  - `Small / Metadata`: 0.875rem (14px) / line-height: 1.5

## 4. Componentes UI
- **Botón Primario:** Fondo `#0B2545`, texto `#FFFFFF`, hover `#1F4E79`, borde sutil, focus-ring `#E8721C`.
- **Botón CTA Acento:** Fondo `#E8721C`, texto `#FFFFFF`, hover `#CF5F13`, sombra ligera `shadow-md`.
- **Tarjetas Industriales:** Fondo blanco, borde `1px solid #E2E8F0`, radio 8px (`rounded-lg`), sombra suave `shadow-sm hover:shadow-md`.
- **Badges de Estatus:** Verificado (verde `#10B981`), Alerta Técnica (amarillo `#F59E0B`), Operación Crítica (rojo `#EF4444`).
