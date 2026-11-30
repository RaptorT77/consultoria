import os

docs_dir = r"d:\RESEARCH\CONSULTORIA\docs"
os.makedirs(docs_dir, exist_ok=True)

docs = {}

docs["01-project-brief.md"] = """# 01. Project Brief - Director Consulting Group

## 1. Información General y Nombre Oficial
- **Nombre Oficial:** Director Consulting Group
- **Posicionamiento:** Consultora B2B especializada en transformación operativa, mejora de desempeño, turnaround industrial, cadena de suministro, calidad, ingeniería y resolución de problemas técnicos para empresas manufactureras.
- **Público Objetivo:** Directores de Planta, Gerentes de Operaciones, Directores de Ingeniería, Gerentes de Calidad y Directores de Cadena de Suministro en plantas automotrices (OEMs y Tier 1/Tier 2), empresas metalmecánicas y sectores industriales regulados.

## 2. Objetivo del Negocio y del Sitio Web
- Proyectar una presencia digital ejecutiva, rigurosa y orientada a resultados técnicos medibles.
- Comunicar la propuesta de valor comprobada: *\"Innovative Engineering Solutions, Focus on metric improvement, guaranteed!\"*.
- Establecer credibilidad inmediata a través de evidencia tangible: turnaround de líneas críticas (Línea 7 Volkswagen con +35% de productividad), monitoreo OEE en tiempo real (Línea C BRP / Kolbenschmidt) y respaldo de clientes industriales globales.

## 3. Alcance del Proyecto (In-Scope)
- Sitio corporativo responsivo completo con 7 vistas/módulos principales: Inicio, Servicios, Industrias, Casos de Éxito, Liderazgo / Equipo, Recursos/Capacidades y Contacto.
- Documentación corporativa exhaustiva (18 especificaciones técnicas y operativas).
- Matriz completa de trazabilidad de contenido (IDs CT-001 a CT-035) y trazabilidad visual (IDs IMG-001 a IMG-015).
- Suite de diseño con paleta ejecutiva: Azul Marino Profundo (#0B2545), Azul Acero (#1F4E79), Naranja Industrial (#E8721C), Gris Humo (#F4F6F8), Gris Pizarra (#5A6472) y Blanco Puro (#FFFFFF).
- Cumplimiento de accesibilidad WCAG 2.2 Nivel AA.

## 4. Fuera de Alcance (Out-of-Scope)
- Invención de certificaciones, testimonios o métricas no presentes en el documento fuente.
- Uso de imágenes de bancos de stock o generadas por IA.
- Datos de contacto ficticios (se preservan los identificadores operativos del documento técnico con placeholders transparentes).

## 5. KPIs y Criterios de Éxito
- **Trazabilidad Absoluta:** 100% de afirmaciones y activos rastreables al PDF \"20261112_JI&FIX OEM Manufacturing Solutions.pdf\".
- **Performance Lighthouse:** Puntuaciones >= 95 en Rendimiento, Accesibilidad, Mejores Prácticas y SEO.
- **Tiempo de Carga:** < 1.2 segundos en conexiones estándar.
"""

docs["02-information-architecture.md"] = """# 02. Arquitectura de Información - Director Consulting Group

## 1. Mapa del Sitio
```
/ (Inicio / Home)
├── #hero (Propuesta de valor y llamado a la acción)
├── #credibilidad (Métricas de impacto y referencias de clientes)
├── #servicios (Consultoría Ejecución, Automatización, Diseño Mecánico, Mantenimiento TPM)
├── #metodologia (Propuesta de Servicio Garantizado y Alcance Pie de Máquina)
├── #casos-de-exito (Turnaround Línea 7 VW y Monitoreo OEE Kolbenschmidt / BRP)
├── #industrias (Automotriz, Aeroespacial, Metalmecánica, Alimentos, Farmacéutica)
├── #liderazgo (Directores de Innovación, Operaciones, Calidad, Materiales y Legal)
├── #capacidades (Matriz de Fabricación y Herramientas Propias de Monitoreo)
└── #contacto (Formulario Ejecutivo y Canales de Enlace Industrial)
```

## 2. Jerarquía de Navegación y Flujo de Usuario
- **Header Sticky:** Logotipo de Director Consulting Group / Placeholder oficial, navegación ancla fluida y botón CTA (\"Agendar Consulta Técnica\").
- **Flujo de Decisión:**
  1. *Impacto Inicial:* Hero con promesa verificable y celda robótica real.
  2. *Validación Rápida:* Marcas automotrices e industriales de primer nivel.
  3. *Solución Técnica:* Portafolio de 4 áreas troncales de ingeniería.
  4. *Demostración Empírica:* Gráficas de productividad antes/hoy (+35%).
  5. *Seguridad y Confianza:* Equipo directivo con perfiles y asesoría jurídica integrada.
  6. *Conversión:* Solicitud de evaluación de línea o diagnóstico en planta.

## 3. Estados de Componentes
- **Estados Vacíos (Empty States):** Componentes con soporte para placeholders editables: `[Agregar información desde el documento]`.
- **Estados de Carga:** Skeleton loaders discretos que mantienen la estructura del layout.
- **Formulario:** Validación en vivo accesible, retroalimentación táctil y modal de confirmación con folio de seguimiento.
"""

docs["03-content-source-mapping.md"] = """# 03. Mapeo de Fuentes de Contenido - Director Consulting Group

## 1. Registro del Documento Fuente
- **Archivo Fuente:** `20261112_JI&FIX OEM Manufacturing Solutions.pdf` (8 páginas, edición ejecutiva de consorcio técnico de manufactura).
- **Entidades Representadas:** Director Consulting Group / VCG Continental / JI&FIX Sigma / HC Advanced Automation.

## 2. Inventario de Contenido y Ubicación en Documento
| ID Dato | Sección Web | Contenido Extraído | Fuente en PDF | Estado |
|---|---|---|---|---|
| CT-001 | Hero | \"INNOVATIVE ENGINEERING SOLUTIONS, Focus on metric improvement, guaranteed!\" | Pág. 1, Encabezado superior | Verificado |
| CT-002 | Hero | \"We help our customers with solutions ranging from design & calculation to Industrialization of production lines.\" | Pág. 1, Bloque derecho | Verificado |
| CT-003 | Hero / Credibilidad | \"WE TRACK IMPROVEMENTS AND DELIVER!\" | Pág. 1, Franja intermedia | Verificado |
| CT-004 | Clientes / Industrias | Logos y referencias: VW, Ford, Nissan, Navistar, Stellantis, Magna, Gestamp, Benteler, etc. | Pág. 2, Todo el pliego | Verificado |
| CT-005 | Equipo / Liderazgo | Gildardo Torres (Innovation & Technology Director), Francisco Alvarez, Fernando Martinez, etc. | Pág. 3 y Pág. 8 | Verificado |
| CT-006 | Servicios Core 1 | Consultoría Administrativa & Analítica vs KPIs, Six Sigma, TPM, Lean Manufacturing, PMI | Pág. 4, Bloque 1 | Verificado |
| CT-007 | Servicios Core 2 | Automatización, PLC, Robot, Visión, Soldadura, Digital Twin, Simulación de líneas | Pág. 4, Bloque 2 | Verificado |
| CT-008 | Servicios Core 3 | Diseño Mecánico, Rediseño y optimización de dispositivos, Mecanizado, Optimización materiales | Pág. 4, Bloque 3 | Verificado |
| CT-009 | Servicios Core 4 | Mantenimiento Industrial + TPM, Suministro personal especializado México y USA, Subestaciones | Pág. 4, Bloque 4 | Verificado |
| CT-010 | Caso de Éxito VW | Turnaround Línea 7 VW: de paros e inestabilidad a +35% productividad (1,800 unidades) | Pág. 6, Pliego completo | Verificado |
| CT-011 | Metodología / Oferta | Bloque mínimo 2.5 meses, equipo 4-6 personas + 1 consultor, garantía de productividad Actual + X% | Pág. 7, Pliego superior | Verificado |
| CT-012 | Contacto / Sedes | Monterrey, N.L. / Puebla / Tijuana, B.C., soporte 24 horas | Pág. 5, 7 y 8 | Verificado |
"""

docs["04-design-system.md"] = """# 04. Design System - Director Consulting Group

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
"""

docs["05-technical-architecture.md"] = """# 05. Arquitectura Técnica - Director Consulting Group

## 1. Stack Tecnológico
- **Framework Frontend:** React 19 + TypeScript + Vite para compilación instantánea y zero-overhead.
- **Estilos:** Tailwind CSS con variables de diseño personalizadas.
- **Iconografía:** Lucide React (iconos lineales técnicos y minimalistas).
- **Enrutamiento:** Arquitectura Single Page Application modular con smooth-scrolling seccional y páginas de soporte.
- **Imágenes:** WebP / PNG optimizados servidos estáticamente desde `/public/images/`.

## 2. Estructura del Código
```
src/
├── components/
│   ├── layout/ (Header, Footer, Container, SectionHeader)
│   ├── ui/ (Button, Card, Badge, Modal, Tabs)
│   ├── sections/ (Hero, Credibility, Services, Methodology, CaseStudy, Leadership, Capabilities, Contact)
│   └── media/ (TraceableImage con tooltip de fuente en PDF)
├── content/ (Datos tipados extraídos del PDF)
├── types/ (Interfaces de servicios, equipo, métricas, trazabilidad)
├── utils/ (Validaciones, animaciones, enlaces)
└── App.tsx (Composición principal)
```

## 3. Estrategia de Rendimiento y Seguridad
- Cero dependencias analíticas de terceros sin autorización.
- Headers de seguridad CSP, X-Frame-Options y Strict-Transport-Security.
- Validación completa de campos de formulario con desinfección contra inyecciones XSS.
- Optimización de fuentes del sistema para eliminar parpadeo de layout shift (CLS = 0).
"""

docs["06-content-guidelines.md"] = """# 06. Pautas de Contenido y Tono de Voz - Director Consulting Group

## 1. Tono y Estilo Institucional
- **Ejecutivo, Sobrio y Cuantitativo:** Se evitan superlativos vacíos (\"los mejores\", \"soluciones mágicas\"). Se emplean términos precisos de planta: *OEE, tiempo de ciclo, takt time, TPM, Six Sigma, Digital Twin, PLC, servomotores, herramentales, MTBF, MTTR*.
- **Orientación a Resultados Demostrables:** Cada afirmación debe basarse en métricos: *\"Actual + X% de productividad garantizada\", \"Incremento de +35% en Línea 7 VW\", \"Soporte operativo 24 horas\"*.

## 2. Reglas de Trazabilidad Factual
- Prohibición absoluta de inventar casos, certificaciones (p. ej. ISO no respaldadas expresamente) o alianzas no presentes en el PDF.
- Los placeholders obligatorios deben seguir la convención:
  `[Insertar información autorizada desde el PDF]` o `[Agregar información desde el documento]`.
- Nombres de personas, cargos y titulaciones deben coincidir exactamente con el documento fuente.
"""

for fname, content in docs.items():
    with open(os.path.join(docs_dir, fname), "w", encoding="utf-8") as f:
        f.write(content)

print(f"Generated {len(docs)} docs (01 to 06).")
