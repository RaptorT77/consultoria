# 12. Registro de Cambios (Changelog) - Director Consulting Group

## Versión 3.3.0 (2026-11-30) - Arquitectura y Optimización Integral para Motores de Búsqueda (SEO)
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Entregables:**
  - Implementación de `public/robots.txt` y mapa del sitio XML `public/sitemap.xml` con enriquecimiento de metadatos de imágenes según estándar Google Image Sitemap.
  - Reestructuración de etiquetas `<head>`: título estratégico con palabras clave de manufactura y turnaround, meta descripción persuasiva de 155 caracteres, canonical tag y geo-targeting regional (`MX-NLE`, Monterrey).
  - Marcado estructurado Schema.org JSON-LD con arquitectura multi-entidad (`WebSite`, `ProfessionalService` / `Organization`, `BreadcrumbList`, y `FAQPage` para rich snippets en Google).
  - Optimización de Core Web Vitals: precarga de isotipo y carga eager con `fetchpriority="high"` en la imagen principal de la celda robótica (`IMG-001`).

## Versión 3.2.0 (2026-11-30) - Integración del Logotipo Oficial de Director Consulting Group
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Entregables:**
  - Integración de la identidad visual oficial con isotipo de engrane e inicial estilizada "D" en gradientes azul acero y bronce metalizado.
  - Generación de suite completa de activos en `public/images/brand/`:
    - `logo_horizontal_transparent.png`: Versión apaisada armónica para Header (`Header.tsx`) a altura adaptativa `h-10 sm:h-12`.
    - `logo_horizontal_dark_mode.png`: Versión de alto contraste para superficies oscuras en Footer (`Footer.tsx`) y Hub de Contacto (`ContactSection.tsx`).
    - `logo_stacked.png`: Versión vertical original completa.
    - `logo_emblem.png`: Isotipo independiente.
    - Favicons e iconos táctiles en `public/` (`favicon.png`, `favicon-32x32.png`, `apple-touch-icon.png`).
  - Sustitución de todos los marcadores provisionales y SVGs genéricos por el logotipo corporativo oficial.

## Versión 3.1.0 (2026-11-30) - Desagregación y Organización Armoniosa de Logotipos de Clientes
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Referencia Documental:** PDF `20261112_JI&FIX OEM Manufacturing Solutions.pdf` (Pág. 2, `IMG-003`).
- **Entregables:**
  - Extracción individual de alta precisión y sin distorsión de cada uno de los logotipos contenidos en el mosaico escaneado original.
  - Preservación 100% íntegra de colores corporativos originales, proporciones geométricas y textos de marcas (sin alteración cromática, invención de íconos ni eliminación).
  - Creación de un catálogo visual interactivo de 40+ activos de marca (`public/images/logos/manifest.json` y `public/logos_catalog.html`).
  - Rediseño de la sección de Clientes en `CredibilityBar.tsx`: cuadrícula adaptable responsiva con tarjetas individuales limpias, micro-interacción al hover (`hover:border-brand-orange hover:-translate-y-0.5`), y filtros por categoría (*Todos*, *Automotriz OEM*, *Tier 1 / Proveedores*, *Industrial y Alimentos*, *Sector Público e Infraestructura*).
  - Implementación de un visor colapsable para inspección del mosaico documental completo original (`IMG-003 | PDF Pág. 2`) asegurando 100% de trazabilidad de auditoría.
  - Cobertura de pruebas unitarias (`tests/unit/traceability.test.ts`) para validar la existencia física de cada logotipo en disco.

## Versión 3.0.0 (2026-11-30) - Alineación Visual con Referencia HCAA (https://www.hcaa.com.mx/)
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Referencia Visual:** `https://www.hcaa.com.mx/` (Hoja de estilo `style.css`).
- **Referencia Documental:** PDF `20261112_JI&FIX OEM Manufacturing Solutions.pdf`.
- **Entregables:**
  - Auditoría técnica y extracción exhaustiva de design tokens desde `https://www.hcaa.com.mx/style.css` (`docs/design-reference-audit.md`).
  - Implementación de la paleta oficial HCAA: Industrial Orange (`#FE3800`), Primary Hover (`#D93000`), Pure Black (`#000000`), Dark Text (`#111111`), Muted Text (`#666666`), Light Border (`#E5E5E5`), Dark Border (`#333333`).
  - Integración de la tipografía Google Fonts `DM Sans` en pesos 400, 500 y 700 para toda la web.
  - Rediseño del Header a cabecera de alto contraste blanco (`rgba(255,255,255,0.95)` con borde `#E5E5E5`) y navegación en texto `#111111` uppercase 700 con tracking `0.05em`.
  - Adaptación de botones con variantes primarias `#FE3800` y ghost white sobre fondo oscuro.
  - Tarjetas de servicio y liderazgo con elevación suave al hover (`transform: translateY(-5px); border-color: #FE3800`).
  - Modal dark con fondo `#000000` y borde técnico `#333333`.
  - Footer negro puro (`#000000`) con línea superior `2px solid #FE3800`.
  - Preservación íntegra del 100% de textos, datos, imágenes y trazabilidad del PDF.

## Versión 2.1.0 (2026-11-30) - Corrección de Rutas de Activos y Optimización de Distribución en Pantalla
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Entregables:**
  - Implementación de la utilidad `getAssetUrl` (`src/utils/assetUrl.ts`) para resolver dinámicamente cualquier ruta de imagen contra el subpath de GitHub Pages (`/consultoria/`).
  - Resolución del error 404 en la imagen de la celda robótica del Hero (`IMG-001`).
  - Ampliación del ancho del contenedor principal a `max-w-7xl 2xl:max-w-[1380px]` para eliminar vacíos laterales excesivos en monitores de alta resolución (1080p, 1440p).
  - Optimización responsiva del Header: despliegue de navegación completa desde `lg` (1024px) y menú colapsable táctil optimizado para tablets y móviles (`lg:hidden`).
  - Iluminación ambiental y proporción balanceada en el bloque Hero.

## Versión 2.0.0 (2026-11-30) - Alineación Visual con Referencia Xosol Leadership
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Referencia Visual:** `https://xosol.com/leadership/`
- **Referencia Documental:** PDF `20261112_JI&FIX OEM Manufacturing Solutions.pdf`.
- **Entregables:**
  - Auditoría visual y técnica profunda de la referencia (`docs/design-reference-audit.md`) extrayendo tokens tipográficos, paleta de colores, espaciados y componentes.
  - Implementación de la tipografía Google Fonts `Work Sans` en pesos 300, 400, 500, 600, 700 y 900.
  - Actualización de la paleta corporativa a Midnight Navy (`#051934`), Industrial Orange (`#F36F21`), y Cool Smoke (`#F2F5F8`).
  - Restructuración del contenedor principal a 1170px (`max-w-xosol`).
  - Rediseño de las tarjetas del Directorio de Liderazgo en dos niveles organizacionales con proporción de aspecto 4:5, barra de acento superior al hover y enlaces `Leer Biografía →`.
  - Rediseño del modal de biografía con arquitectura asimétrica 5/7 (fotografía en retrato + biografía estructurada).
  - Preservación íntegra del 100% de los textos, biografías, métricas y trazabilidad documental derivada del PDF.

## Versión 1.0.0 (2026-11-30)
- **Autor:** Equipo de Arquitectura e Ingeniería Web.
- **Referencia Documental:** PDF `20261112_JI&FIX OEM Manufacturing Solutions.pdf`.
- **Entregables:**
  - Creación de la arquitectura de información completa para Director Consulting Group.
  - Implementación del Design System con paleta corporativa `#0B2545`, `#1F4E79`, `#E8721C`, `#F4F6F8`, `#5A6472`.
  - Extracción y optimización de 15 activos visuales trazables exclusivamente desde el PDF fuente.
  - Desarrollo de secciones: Hero, Credibilidad, Servicios Core, Metodología/Propuesta, Casos de Éxito (Línea 7 VW y Monitoreo OEE), Liderazgo Técnico y Formulario de Contacto.
  - Generación de las 18 especificaciones técnicas y matrices de trazabilidad obligatorias.
