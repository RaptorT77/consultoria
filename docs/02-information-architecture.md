# 02. Arquitectura de Información - Director Consulting Group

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
- **Header Sticky:** Logotipo de Director Consulting Group / Placeholder oficial, navegación ancla fluida y botón CTA ("Agendar Consulta Técnica").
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
