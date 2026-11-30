# 12. Registro de Cambios (Changelog) - Director Consulting Group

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
