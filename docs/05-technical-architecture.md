# 05. Arquitectura Técnica - Director Consulting Group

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
