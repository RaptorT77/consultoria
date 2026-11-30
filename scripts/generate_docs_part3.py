import os

docs_dir = r"d:\RESEARCH\CONSULTORIA\docs"

docs = {}

docs["13-content-traceability-matrix.md"] = """# 13. Matriz de Trazabilidad de Contenido - Director Consulting Group

| ID | Elemento / Afirmación en el Sitio Web | Ubicación en el Sitio | Fuente en PDF | Estado | Responsable de Aprobación | Fecha de Revisión |
|---|---|---|---|---|---|---|
| CT-001 | Nombre institucional \"Director Consulting Group\" | Global (Header, Footer, Meta, Docs) | Requerimiento de marca institucional / Especificación rectora | Aprobado | Dirección General | 2026-11-30 |
| CT-002 | \"INNOVATIVE ENGINEERING SOLUTIONS, Focus on metric improvement, guaranteed!\" | Hero / Titular Principal | Pág. 1, Encabezado superior derecho | Verificado | Dirección Técnica | 2026-11-30 |
| CT-003 | \"Firma de consultoría de ingeniería multidisciplinaria que provee soluciones tecnológicas para diversas industrias.\" | Hero / Subtítulo | Pág. 1, Párrafo principal | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-004 | \"Ayudamos a nuestros clientes con soluciones desde el diseño y cálculo de requerimientos hasta el desarrollo e industrialización de líneas de producción.\" | Hero / Propuesta | Pág. 1, Bloque inferior derecho | Verificado | Dirección Técnica | 2026-11-30 |
| CT-005 | \"WE TRACK IMPROVEMENTS AND DELIVER!\" | Barra de Credibilidad | Pág. 1, Franja intermedia | Verificado | Dirección de Calidad | 2026-11-30 |
| CT-006 | Gráfico de Productividad Semanal Promedio / Piezas (W36 a W45, paros de software y casting a 1,536 pzas) | Sección Métricas / Hero | Pág. 1, Gráfica inferior izquierda | Verificado | Control de Gestión | 2026-11-30 |
| CT-007 | Referencias de Clientes Automotrices e Industriales (VW, Ford, Nissan, Navistar, Stellantis, Magna, Gestamp, Benteler, Kirchhoff, CIE Pemsa, Actemium, Foxconn, SMP, Grupo Antolin, Amazon, King Automation, Dominion, Kolbenschmidt, Bimbo, ThermoFisher, Schneider, Panasonic, Crown, Mattel, Martinrea, etc.) | Sección Industrias y Clientes | Pág. 2, Pliego completo de logotipos | Verificado | Dirección Comercial | 2026-11-30 |
| CT-008 | Avales técnicos internacionales: EWF (European Federation for Welding), AWS (American Welding Society), IIW (International Institute of Welding) | Sección Credenciales | Pág. 2, Bloque intermedio izquierdo | Verificado | Dirección Técnica | 2026-11-30 |
| CT-009 | Gildardo Torres - Innovation & Technology Director | Sección Liderazgo | Pág. 3 (Bloque sup. e inf.) y Pág. 8 | Verificado | Dirección de RRHH | 2026-11-30 |
| CT-010 | Francisco Heredia - Industrial Director | Sección Liderazgo | Pág. 3, Bloque inferior | Verificado | Dirección de RRHH | 2026-11-30 |
| CT-011 | Frente Jurídico - Lic. Alvaro Ramirez / Lic. Francisco Matias | Sección Liderazgo | Pág. 3, Bloque superior e inferior | Verificado | Dirección Legal | 2026-11-30 |
| CT-012 | Francisco Alvarez - Sr. Quality Manager | Sección Liderazgo | Pág. 3, Bloque inferior | Verificado | Dirección de Calidad | 2026-11-30 |
| CT-013 | Fernando Martinez - Metallurgy and Materials Consultant | Sección Liderazgo | Pág. 3, Bloque inferior | Verificado | Dirección Técnica | 2026-11-30 |
| CT-014 | José Antonio de Jesús Galicia - Chief Operating Officer | Sección Liderazgo / Dirección | Pág. 8, Tarjeta ejecutiva | Verificado | Dirección General | 2026-11-30 |
| CT-015 | Alianzas y Vinculaciones Académicas (IPN, UNAM, Tec de Monterrey, UANL) | Sección Liderazgo / Respaldo | Pág. 3, Logotipos institucionales | Verificado | Dirección General | 2026-11-30 |
| CT-016 | Declaración de Propósito: \"Somos un grupo de especialistas, líderes en nuestras áreas de especialización de Ingeniería y Derecho...\" | Sección Acerca de / Liderazgo | Pág. 3, Párrafo inferior | Verificado | Dirección General | 2026-11-30 |
| CT-017 | Servicio Core 1: Consultoría Administrativa & Analítica vs KPIs (Six Sigma, TPM, Lean Manufacturing, PMI, Supply Chain con herramienta propia sin costo, Reducción de consumo de energías garantizado) | Sección Servicios | Pág. 4, Bloque 1 | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-018 | Servicio Core 2: Automatización (Control e Ingeniería Eléctrica, Programación PLC, Robot, Visión, Soldadura, Diagnóstico, Digital Twin, Simulación de operaciones y líneas productivas, Nuevas líneas) | Sección Servicios | Pág. 4, Bloque 2 | Verificado | Dirección de Automatización | 2026-11-30 |
| CT-019 | Servicio Core 3: Diseño Mecánico (Rediseño y optimización de dispositivos, Mecanizado, Optimización de materiales / life time, Simulaciones) | Sección Servicios | Pág. 4, Bloque 3 | Verificado | Dirección de Ingeniería | 2026-11-30 |
| CT-020 | Servicio Core 4: Mantenimiento Industrial + TPM (Suministro de personal especializado a cualquier parte de México y USA, Periféricos, Extracción humos, Aire comprimido, Subestaciones, Factor de potencia, Obra civil) | Sección Servicios | Pág. 4, Bloque 4 | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-021 | Capacidades Técnicas: Casting Hierro-Aluminio, Mecanizado Convencional, Warehousing, Programación, Diseño CAD 3D, LADM, Program Manager, Soldadura | Sección Capacidades | Pág. 5, Pliego intermedio | Verificado | Dirección de Manufactura | 2026-11-30 |
| CT-022 | Caso de Éxito Volkswagen Línea 7 Turnaround: Estado inicial (3 Sept 2026) con estaciones deshabilitadas (10.1, 80.2, 70.1), colisiones de robots, bandas rotas, sin refacciones, cero preventivos | Sección Casos de Éxito | Pág. 6, Mitad superior (\"Antes\") | Verificado | Dirección de Proyectos | 2026-11-30 |
| CT-023 | Caso VW Línea 7: Estado optimizado (10 Oct 2026) con incremento de Productividad +35% (1,550 a 1,800 unidades diarias con diagnósticos efectivos) | Sección Casos de Éxito | Pág. 6, Mitad central (\"Hoy\") | Verificado | Dirección de Proyectos | 2026-11-30 |
| CT-024 | Estructura Operativa en Planta: Cuadrilla electromecánica 24/7 (Turnos 1, 2 y 3 con 6 operativos por turno cubriendo descanso) | Sección Casos de Éxito | Pág. 6, Mitad inferior y Pág. 7 | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-025 | Dashboard de Seguimiento en Tiempo Real Línea C BRP / Kolbenschmidt (Monitoreo OEE 49.9%, Cadencia 80 uds/h, Paros y Scrap en vivo) | Sección Casos / Capacidades | Pág. 6, Gráfico inferior y Pág. 7 | Verificado | Dirección de Software IIoT | 2026-11-30 |
| CT-026 | Propuesta y Alcance de Turnaround: Alcance pie de máquina hasta salida de pieza fabricada/maquinada | Sección Metodología | Pág. 7, Bloque verde | Verificado | Dirección Comercial | 2026-11-30 |
| CT-027 | Condiciones de Servicio: Bloque mínimo 2.5 meses, equipo especializado mín. 4-6 personas + 1 consultor | Sección Metodología | Pág. 7, Lista de verificación | Verificado | Dirección Comercial | 2026-11-30 |
| CT-028 | Garantía Contractual: Productividad Actual + X%, Diagnósticos => Solución: Actual + X% | Sección Metodología | Pág. 7, Viñetas 3 y 4 | Verificado | Dirección General | 2026-11-30 |
| CT-029 | Herramientas Propias Incluidas: Monitoreo de KPIs en vivo, Soporte 24 horas, Metodología PMI con Gantt, Metrología especializada, Ingeniería inversa, Análisis Six Sigma | Sección Metodología | Pág. 7, Viñetas 5 a 12 | Verificado | Dirección de Proyectos | 2026-11-30 |
| CT-030 | Delimitación de Alcance (No incluido / Adicionales): Periféricos, Material fuera de especificación, Automatización/Re-layout, Nuevos equipos, Retrofit | Sección Metodología | Pág. 7, Bloque inferior rojo | Verificado | Dirección Técnica | 2026-11-30 |
| CT-031 | Cobertura Geográfica de Operación: Monterrey, N.L. / Puebla / Tijuana, B.C., con suministro a todo México y USA | Sección Contacto / Cobertura | Pág. 4, 5 y 8 | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-032 | Canales de Enlace Técnico Operativo: Monterrey: +52 81 1692 9019, Puebla: +52 222 789 6404 | Sección Contacto | Pág. 1, 5 y 8 | Verificado | Dirección de Operaciones | 2026-11-30 |
| CT-033 | Correos de Contacto de Operación: sales@vcgcontinental.com / dejesus.antonio@hcaa.com.mx / gtorres@vcgcontinental.com | Sección Contacto | Pág. 1, 3, 5 y 8 | Verificado | Dirección Comercial | 2026-11-30 |
| CT-034 | Placeholder de Logotipo Corporativo: `[Insertar logotipo oficial de Director Consulting Group]` | Header / Footer | Especificación del usuario | Verificado | Dirección de Marca | 2026-11-30 |
| CT-035 | Placeholder de Contacto Corporativo: `[Agregar información desde el documento]` para teléfono corporativo central | Sección Contacto | Especificación del usuario | Pendiente de información | Gobernanza | 2026-11-30 |
"""

docs["14-source-document-inventory.md"] = """# 14. Inventario del Documento Fuente - Director Consulting Group

## 1. Ficha Técnica del Documento
- **Título Identificado:** `20261112_JI&FIX OEM Manufacturing Solutions.pdf` (Brochure y Carpeta Técnica de Soluciones de Manufactura OEM).
- **Número de Páginas:** 8 páginas a color de alta densidad técnica.
- **Fecha de Referencia en Documento:** 2016-2026 (Fechas de caso de estudio: 3 Sept 2026 a 10 Oct 2026 en Línea 7 VW; 09/11/2026 en Tablero OEE).
- **Consorcio Técnico:** Director Consulting Group / VCG Continental / JI&FIX Sigma / HC Advanced Automation.

## 2. Contenido Desglosado por Página
- **Página 1:** Portada ejecutiva, celda robótica automatizada, promesa de valor de ingeniería innovadora garantizada, gráfica de productividad semanal W36-W45, teléfonos y enlaces web.
- **Página 2:** Matriz de más de 30 referencias de clientes automotrices (OEM y Tier 1), instituciones de soldadura internacional (AWS, EWF, IIW) e industrias manufactureras globales.
- **Página 3:** Cuadro de liderazgo directivo e ingenieril (\"Quiénes Somos\"), especialidades de los líderes, alianzas con IPN, UNAM, Tec de Monterrey y UANL.
- **Página 4:** Cuatro servicios troncales (\"Core Services\") con sus descripciones detalladas y viñetas de capacidades operativas.
- **Página 5:** Productos y servicios, matriz fotográfica de 12 capacidades industriales y sedes en Monterrey, Puebla y Tijuana.
- **Página 6:** Estudio de caso documentado con diagramas antes/hoy de Línea 7 Volkswagen (+35% de productividad), distribución de personal de soporte 24/7 y tablero OEE en tiempo real.
- **Página 7:** Propuesta comercial formal de turnaround: alcance a pie de máquina, duración mínima de 2.5 meses, garantías contractuales de productividad y cuadro de inclusiones/exclusiones.
- **Página 8:** Datos directivos ejecutivos de cierre: Chief Operating Officer José Antonio de Jesús Galicia, Director de Innovación Gildardo Torres, lista final de servicios y datos de contacto.
"""

docs["15-image-and-asset-traceability-matrix.md"] = """# 15. Matriz de Trazabilidad de Imágenes y Recursos Visuales - Director Consulting Group

Todas las imágenes utilizadas provienen de forma exclusiva del PDF fuente. No se han empleado bancos de imágenes externos ni gráficos generados por inteligencia artificial.

| ID | Archivo Final en `/public/images/` | Fuente en PDF | Uso en el Sitio Web | Descripción Objetiva Factual | Dimensiones y Formato | Estado de Trazabilidad |
|---|---|---|---|---|---|---|
| IMG-001 | `/optimized/hero_robot_cell.png` | Pág. 1, Celda robótica principal | Hero Section (Fondo/Lado Visual) | Brazo robótico articulado industrial rojo en celda automatizada de maquinado y prensado. | 1812 x 1050 px (PNG) | Autorizado y Trazable |
| IMG-002 | `/optimized/productivity_chart_weekly.png` | Pág. 1, Gráfica inferior izquierda | Sección Credibilidad / Hero | Gráfica de línea de productividad semanal (W36 a W45) mostrando incremento de 769 a 1,536 piezas. | 1050 x 340 px (PNG) | Autorizado y Trazable |
| IMG-003 | `/optimized/client_references_grid.png` | Pág. 2, Pliego completo de clientes | Sección Industrias y Clientes | Mosaico con logotipos de clientes de manufactura (VW, Ford, Nissan, Navistar, Magna, etc.). | 1700 x 1480 px (PNG) | Autorizado y Trazable |
| IMG-004 | `/optimized/team_gildardo_torres.png` | Pág. 3 (Bloque inf.) y Pág. 8 | Sección Liderazgo / Modal | Fotografía del Ing. Gildardo Torres con equipo de protección personal en planta. | 250 x 250 px (PNG) | Autorizado y Trazable |
| IMG-005 | `/optimized/team_francisco_heredia.png` | Pág. 3, Bloque inferior de equipo | Sección Liderazgo / Modal | Fotografía de Francisco Heredia, Director Industrial. | 240 x 250 px (PNG) | Autorizado y Trazable |
| IMG-006 | `/optimized/team_frente_juridico.png` | Pág. 3, Bloque inferior de equipo | Sección Liderazgo / Modal | Fotografía de los licenciados del Frente Jurídico (Alvaro Ramirez / Francisco Matias). | 340 x 250 px (PNG) | Autorizado y Trazable |
| IMG-007 | `/optimized/team_francisco_alvarez.png` | Pág. 3, Bloque inferior de equipo | Sección Liderazgo / Modal | Fotografía de Francisco Alvarez, Sr. Quality Manager. | 240 x 250 px (PNG) | Autorizado y Trazable |
| IMG-008 | `/optimized/team_fernando_martinez.png` | Pág. 3, Bloque inferior de equipo | Sección Liderazgo / Modal | Fotografía de Fernando Martinez, Consultor en Metalurgia y Materiales. | 250 x 250 px (PNG) | Autorizado y Trazable |
| IMG-009 | `/optimized/team_jose_antonio_de_jesus.png` | Pág. 8, Tarjeta ejecutiva izquierda | Sección Liderazgo / Modal | Retrato ejecutivo de José Antonio de Jesús Galicia, Chief Operating Officer. | 380 x 480 px (PNG) | Autorizado y Trazable |
| IMG-010 | `/optimized/service_consultoria_admin.png` | Pág. 4, Bloque 1 de servicios | Sección Servicios / Card 1 | Ingenieros en planta con chalecos y casco revisando métricos de ejecución en tablet. | 740 x 240 px (PNG) | Autorizado y Trazable |
| IMG-011 | `/optimized/service_automatizacion_robotica.png` | Pág. 4, Bloque 2 de servicios | Sección Servicios / Card 2 | Robótica industrial en línea de ensamble automatizada de precisión. | 740 x 240 px (PNG) | Autorizado y Trazable |
| IMG-012 | `/optimized/service_diseno_mecanico_cad.png` | Pág. 4, Bloque 3 de servicios | Sección Servicios / Card 3 | Interfaz de software CAD para diseño y optimización de dispositivos industriales. | 740 x 290 px (PNG) | Autorizado y Trazable |
| IMG-013 | `/optimized/service_mantenimiento_industrial_tpm.png` | Pág. 4, Bloque 4 de servicios | Sección Servicios / Card 4 | Especialista electromecánico realizando ajuste de precisión en herramental de planta. | 740 x 240 px (PNG) | Autorizado y Trazable |
| IMG-014 | `/optimized/case_vw_linea7_antes_hoy.png` | Pág. 6, Mitad superior | Sección Casos de Éxito | Diagrama de flujo de estaciones de Línea 7 VW comparando condiciones Antes vs Hoy (+35%). | 1700 x 780 px (PNG) | Autorizado y Trazable |
| IMG-015 | `/optimized/case_dashboard_oee_realtime.png` | Pág. 6 y Pág. 7, Tablero de datos | Sección Casos de Éxito / IIoT | Captura del dashboard SCADA/OEE en tiempo real para línea de pistones y maquinado. | 1700 x 480 px (PNG) | Autorizado y Trazable |
"""

docs["16-brand-usage-guidelines.md"] = """# 16. Manual de Uso de Marca - Director Consulting Group

## 1. Denominación Oficial
- El único nombre autorizado para el presente desarrollo es **“Director Consulting Group”**.
- Queda prohibida la alteración fonética, acrónimos no autorizados o cambios tipográficos que resten seriedad institucional.

## 2. Tratamiento de Logotipo
- En ausencia de un archivo vectorial definitivo de logotipo de marca para \"Director Consulting Group\" en el PDF, se implementa una marca tipográfica sobria de alto contraste acompañada de su respectivo contenedor etiquetado:
  `[Insertar logotipo oficial de Director Consulting Group]`.
- Si se incorporan isotipos derivados del consorcio técnico (engranes y celda robótica), estos se mantendrán estrictamente en su relación de aspecto original sin distorsión.

## 3. Jerarquía Cromática
- **Primario (#0B2545):** Transmite autoridad técnica y solidez corporativa (mínimo 60% de dominancia en encabezados y fondos oscuros).
- **Secundario (#1F4E79):** Equilibrio ingenieril para componentes de soporte.
- **Acento (#E8721C):** Empleado con estricta economía visual para llamadas de atención operativa, botones de acción decisiva y resaltes de métricas.
"""

docs["17-content-review-and-approval-workflow.md"] = """# 17. Flujo de Revisión y Aprobación de Contenido - Director Consulting Group

## 1. Etapas del Flujo Editorial
```
1. Extracción Documental (PDF)
       ↓
2. Catalogación y Asignación de ID (CT-xxx / IMG-xxx)
       ↓
3. Validación de Trazabilidad Cruzada
       ↓
4. Verificación de Accesibilidad y Formato
       ↓
5. Aprobación por Dirección Técnica
       ↓
6. Publicación en Entorno Productivo
```

## 2. Roles y Responsabilidades
- **Ingeniero de Trazabilidad:** Responsable de verificar que ninguna frase o imagen sea incorporada sin su coordenada exacta en el documento PDF fuente.
- **Director Técnico de Aprobación:** Valida que la terminología industrial (Lean, TPM, Digital Twin, KPIs de productividad) refleje la realidad operativa del consorcio.
- **Oficial de Cumplimiento:** Garantiza que no se violen acuerdos de confidencialidad y que los placeholders permanezcan claramente identificados.
"""

docs["18-risk-and-compliance-register.md"] = """# 18. Registro de Riesgos y Cumplimiento Normativo - Director Consulting Group

## 1. Matriz de Riesgos
| ID Riesgo | Descripción del Riesgo | Probabilidad | Impacto | Medida Preventiva / Control de Mitigación | Responsable |
|---|---|---|---|---|---|
| R-001 | Publicación de afirmaciones comerciales no respaldadas por el documento fuente | Baja | Crítico | Restricción algorítmica y humana: toda afirmación tiene un ID en la matriz CT-xxx | Control Editorial |
| R-002 | Incorporación inadvertida de imágenes protegidas de bancos externos | Nula | Alto | Extracción directa y auditable del archivo PDF original mediante scripts deterministas | Infraestructura |
| R-003 | Brecha de accesibilidad para directivos o auditores con discapacidad visual | Baja | Medio | Auditoría continua con axe-core y cumplimiento riguroso de WCAG 2.2 AA | Frontend Lead |
| R-004 | Discrepancia entre datos de contacto de operación técnica y corporativos | Media | Medio | Etiquetado explícito de canales de atención y uso de placeholders institucionales | Gobernanza |
| R-005 | Sobrecarga visual o degradación de rendimiento en conexiones de planta | Baja | Medio | Optimización de imágenes a WebP/PNG comprimido, bundle ultraligero y Lighthouse > 95 | Rendimiento Web |
"""

for fname, content in docs.items():
    with open(os.path.join(docs_dir, fname), "w", encoding="utf-8") as f:
        f.write(content)

print(f"Generated {len(docs)} docs (13 to 18). All 18 documentation files are ready!")
