# Director Consulting Group - Plataforma Web Corporativa

> **Consultoría B2B especializada en transformación operativa, mejora de desempeño, turnaround industrial, cadena de suministro, calidad, ingeniería y resolución de problemas técnicos para empresas manufactureras.**

---

## 1. Identidad de Marca y Gobernanza
- **Nombre Oficial:** Director Consulting Group.
- **Principio Rector:** Todo el contenido textual, técnico y visual del proyecto proviene exclusivamente del documento técnico de referencia (`20261112_JI&FIX OEM Manufacturing Solutions.pdf`).
- **Trazabilidad Absoluta:** Cada afirmación, métrica, persona y recurso visual está catalogado con identificadores únicos (`CT-xxx` y `IMG-xxx`) vinculados a su página exacta en el PDF.
- **Logotipo Institucional:** Si no se dispone del archivo vectorial definitivo, se utiliza el placeholder oficial: `[Insertar logotipo oficial de Director Consulting Group]`.

---

## 2. Propuesta de Valor y Soluciones Industriales
- **Lema Rector:** *\"INNOVATIVE ENGINEERING SOLUTIONS, Focus on metric improvement, guaranteed!\"*
- **Garantía Operativa:** Mejora de métricos contractual: *Actual + X% de Productividad*.
- **Casos de Éxito Reales:** Turnaround comprobado en Línea 7 Volkswagen (+35% de productividad, elevación a 1,800 unidades diarias) y monitoreo de eficiencia global (OEE en tiempo real con SCADA propio).
- **Servicios Core:**
  1. Consultoría Administrativa & Analítica vs KPIs (Six Sigma, TPM, Lean Manufacturing, PMI, Supply Chain).
  2. Automatización e Ingeniería Eléctrica (PLC, Robot, Visión, Soldadura, Digital Twin, Simulación).
  3. Diseño Mecánico y Optimización (Rediseño de dispositivos, mecanizado, vida útil de materiales).
  4. Mantenimiento Industrial + TPM (Suministro de cuadrillas 24/7 en México y USA, subestaciones y media tensión).

---

## 3. Stack Tecnológico
- **Frontend Framework:** React 19 + TypeScript.
- **Build Tool:** Vite 6.
- **Styling:** Tailwind CSS con paleta corporativa:
  - Primario: `#0B2545` (Azul Marino Profundo)
  - Secundario: `#1F4E79` (Azul Acero)
  - Acento: `#E8721C` (Naranja Industrial)
  - Fondo Alterno: `#F4F6F8` (Gris Humo)
  - Texto Secundario: `#5A6472` (Gris Pizarra)
  - Base: `#FFFFFF` (Blanco Puro)
- **Iconografía:** Lucide React (iconos técnicos minimalistas).
- **Testing:** Vitest + React Testing Library.

---

## 4. Requisitos Previos e Instalación

### Requisitos:
- Node.js >= 18.0.0 (Recomendado 20 LTS o superior).
- npm >= 9.0.0.

### Instalación:
```bash
# Clonar o situarse en el directorio del proyecto
cd d:/RESEARCH/CONSULTORIA

# Instalar dependencias
npm install
```

---

## 5. Comandos de Operación
| Comando | Propósito |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo local en `http://localhost:3000` |
| `npm run build` | Compila y optimiza el proyecto para producción en `/dist` |
| `npm run preview` | Previsualiza el bundle compilado localmente |
| `npm run typecheck` | Ejecuta la verificación estricta de tipos de TypeScript |
| `npm run test` | Ejecuta las pruebas unitarias y de integración con Vitest |

---

## 6. Estructura del Repositorio
```
/project-root
├── /docs                            # 18 especificaciones técnicas y matrices de trazabilidad
│   ├── 01-project-brief.md
│   ├── 02-information-architecture.md
│   ├── 03-content-source-mapping.md
│   ├── 04-design-system.md
│   ├── 05-technical-architecture.md
│   ├── 06-content-guidelines.md
│   ├── 07-seo-and-analytics.md
│   ├── 08-accessibility.md
│   ├── 09-testing-plan.md
│   ├── 10-deployment-guide.md
│   ├── 11-maintenance-runbook.md
│   ├── 12-change-log.md
│   ├── 13-content-traceability-matrix.md
│   ├── 14-source-document-inventory.md
│   ├── 15-image-and-asset-traceability-matrix.md
│   ├── 16-brand-usage-guidelines.md
│   ├── 17-content-review-and-approval-workflow.md
│   └── 18-risk-and-compliance-register.md
├── /public
│   └── /images
│       ├── /from-pdf                # Renders y extracciones crudas del PDF
│       └── /optimized               # Activos optimizados y trazables para la web
├── /scripts                         # Herramientas de extracción y validación
├── /src
│   ├── /components
│   │   ├── /layout                  # Header, Footer, Container, Navigation
│   │   ├── /ui                      # Button, Card, Badge, Modal, Tabs
│   │   ├── /sections                # Hero, Credibility, Services, Methodology, CaseStudy, Leadership, Contact
│   │   └── /media                   # TraceableImage y visualizadores
│   ├── /content                     # Datos tipados derivados del PDF
│   ├── /types                       # Interfaces TypeScript
│   ├── App.tsx                      # Componente raíz
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Directivas Tailwind y estilos base
├── /tests                           # Pruebas automatizadas
├── index.html                       # HTML semántico con SEO y Schema.org
├── package.json                     # Manifiesto de dependencias y scripts
├── tailwind.config.js               # Paleta ejecutiva y extensiones
├── tsconfig.json                    # Configuración estricta de TypeScript
└── vite.config.ts                   # Configuración del bundler
```

---

## 7. Reglas Estrictas de Imágenes y Contenido
1. **Origen Exclusivo:** Cada fotografía, esquema y gráfica proviene del documento `20261112_JI&FIX OEM Manufacturing Solutions.pdf`.
2. **Cero Imágenes Externas:** Prohibido el uso de Unsplash, Shutterstock o generadores de IA.
3. **Integridad:** Las proporciones y datos contenidos en diagramas técnicos (p. ej. estaciones de Línea 7 VW y tablero OEE) se preservan intactos sin alteración.
4. **Placeholders:** Los datos o recursos no incluidos en el PDF se presentan explícitamente como placeholders editables (`[Agregar información desde el documento]`).

---

## 8. Canales de Contacto Industrial
- **Sede Monterrey:** +52 81 1692 9019
- **Sede Puebla:** +52 222 789 6404
- **Correo Comercial:** `sales@vcgcontinental.com`
- **Dirección Operativa:** `dejesus.antonio@hcaa.com.mx` / `gtorres@vcgcontinental.com`
- **Soporte de Planta:** Cuadrillas 24/7 en cualquier punto de México y Estados Unidos.
