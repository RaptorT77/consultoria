import { ServiceItem, TeamMember, CaseStudy, TurnaroundScope } from '../types';

export const SITE_METADATA = {
  brandName: 'Director Consulting Group',
  logoPlaceholder: '[Insertar logotipo oficial de Director Consulting Group]',
  logoUrl: 'images/brand/logo_horizontal_transparent.png',
  logoDarkUrl: 'images/brand/logo_horizontal_dark_mode.png',
  logoStackedUrl: 'images/brand/logo_stacked_transparent.png',
  logoStackedWhiteUrl: 'images/brand/logo_stacked.png',
  logoEmblemUrl: 'images/brand/logo_emblem.png',
  logoEmblemDarkUrl: 'images/brand/logo_emblem_dark_mode.png',
  tagline: 'INNOVATIVE ENGINEERING SOLUTIONS, Focus on metric improvement, guaranteed!',
  subTagline: 'We track improvements and deliver!',
  description: 'Director Consulting Group es una firma de consultoría en ingeniería multidisciplinaria orientada a la transformación operativa, turnaround industrial y mejora de desempeño garantizado para empresas manufactureras.',
  heroMission: 'Proveemos soluciones tecnológicas para diversas industrias. Apoyamos a nuestros clientes con soluciones que van desde el diseño y cálculo de requerimientos hasta el desarrollo e industrialización de líneas de producción completas.',
  locations: [
    { city: 'Monterrey, N.L.', country: 'México', phone: '+52 81 1692 9019' },
    { city: 'Puebla', country: 'México', phone: '+52 222 789 6404' },
    { city: 'Tijuana, B.C.', country: 'México', phone: '[Agregar teléfono desde el documento]' }
  ],
  supportHotline: 'Soporte especializado 24 horas con cobertura en todo México y Estados Unidos',
  contacts: {
    commercialEmail: 'sales@vcgcontinental.com',
    officerEmail: 'dejesus.antonio@hcaa.com.mx',
    innovationEmail: 'gtorres@vcgcontinental.com',
    corporatePhonePlaceholder: '[Agregar información desde el documento]'
  }
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'consultoria-admin-kpi',
    traceId: 'CT-017',
    title: 'Consultoría Administrativa & Analítica vs KPIs',
    subtitle: 'Gestión rigurosa de velocidad de ejecución, garantías y ROIs',
    description: 'Diagnóstico integral y ejecución en piso para asegurar métricos operativos, estabilización de procesos y retorno de inversión medible.',
    capabilities: [
      'Garantía contractual de métricos y velocidad de ejecución con retornos (ROIs)',
      'Consultoría de Ejecución directa en piso de planta',
      'Metodologías Six Sigma, TPM (Mantenimiento Productivo Total) y Lean Manufacturing',
      'Dirección y administración de proyectos bajo estándares PMI',
      'Supply Chain con herramienta propia de monitoreo sin costo para el cliente',
      'Reducción de consumo de energías garantizado'
    ],
    image: '/images/optimized/service_consultoria_admin.png',
    imageAlt: 'Ingenieros industriales revisando métricos de ejecución y KPIs en tablet en planta'
  },
  {
    id: 'automatizacion-electrica',
    traceId: 'CT-018',
    title: 'Automatización y Control Eléctrico',
    subtitle: 'Robótica de precisión, Digital Twin y líneas de manufactura',
    description: 'Ingeniería avanzada de control e integración de celdas robotizadas para nuevas líneas o modernización de líneas existentes.',
    capabilities: [
      'Control e Ingeniería Eléctrica de alta precisión',
      'Programación experta de PLC, Robots industriales, Visión artificial y Soldadura',
      'Diagnóstico especializado de celdas automatizadas y resolución de fallas',
      'Digital Twin: simulación avanzada de operaciones y líneas productivas completas',
      'Diseño, montaje y puesta en marcha de nuevas líneas de manufactura'
    ],
    image: '/images/optimized/service_automatizacion_robotica.png',
    imageAlt: 'Línea de ensamble automatizada con robots industriales y visión artificial'
  },
  {
    id: 'diseno-mecanico',
    traceId: 'CT-019',
    title: 'Diseño Mecánico y Optimización',
    subtitle: 'CAD 3D, simulación y maximización de vida útil de herramentales',
    description: 'Desarrollo de dispositivos, fixtures y componentes mecánicos con optimización de materiales para extender el ciclo de vida operativo.',
    capabilities: [
      'Diseño Mecánico asistido por computadora (CAD 3D)',
      'Rediseño y optimización de dispositivos de ensamble y sujeción',
      'Mecanizado convencional y de alta precisión (CNC)',
      'Optimización de materiales y tratamiento para extensión de vida útil (life time)',
      'Simulaciones estáticas, dinámicas y de esfuerzos mecánicos'
    ],
    image: '/images/optimized/service_diseno_mecanico_cad.png',
    imageAlt: 'Modelo CAD 3D de dispositivo mecánico y ensamble industrial en software de ingeniería'
  },
  {
    id: 'mantenimiento-tpm',
    traceId: 'CT-020',
    title: 'Mantenimiento Industrial + TPM',
    subtitle: 'Cuadrillas especializadas 24/7 en México y Estados Unidos',
    description: 'Suministro inmediato de personal técnico electromecánico y gestión de instalaciones críticas de potencia y servicios periféricos.',
    capabilities: [
      'Suministro de personal técnico especializado a cualquier parte de México y USA',
      'Mantenimiento preventivo, correctivo y autónomo bajo metodología TPM',
      'Periféricos: extracción de partículas y humos con cumplimiento de regulaciones',
      'Sistemas de aire comprimido, enfriamiento industrial y vacío',
      'Subestaciones eléctricas, tableros, extensiones, protecciones y corrección de Factor de Potencia',
      'Reducción de consumo de energías y adecuaciones a la nave (laminado, extensiones, obra civil)'
    ],
    image: '/images/optimized/service_mantenimiento_industrial_tpm.png',
    imageAlt: 'Técnico electromecánico especialista realizando mantenimiento preventivo en herramental de planta'
  }
];

export const CLIENT_REFERENCES = [
  // OEMs Automotrices
  { name: 'Volkswagen', category: 'Automotriz OEM', note: 'Caso documentado Línea 7', logoImage: 'images/logos/logo_volkswagen.png' },
  { name: 'Ford', category: 'Automotriz OEM', note: 'Plataformas automotrices', logoImage: 'images/logos/logo_ford.png' },
  { name: 'Nissan', category: 'Automotriz OEM', note: 'Manufactura y ensamble', logoImage: 'images/logos/logo_nissan.png' },
  { name: 'Navistar', category: 'Automotriz OEM', note: 'Vehículos pesados', logoImage: 'images/logos/logo_navistar.png' },
  { name: 'Stellantis', category: 'Automotriz OEM', note: 'Líneas de ensamble', logoImage: 'images/logos/logo_stellantis.png' },
  { name: 'Freightliner', category: 'Automotriz OEM', note: 'Transporte y logística', logoImage: 'images/logos/logo_freightliner.png' },
  { name: 'Peugeot', category: 'Automotriz OEM', note: 'Ensamble y carrocería', logoImage: 'images/logos/logo_peugeot.png' },
  { name: 'Ascendum / Volvo', category: 'Automotriz OEM', note: 'Maquinaria y equipo pesado', logoImage: 'images/logos/logo_ascendum_volvo.png' },

  // Tier 1 & Proveedores Industriales
  { name: 'Magna', category: 'Tier 1 / Proveedores', note: 'Componentes estructurales', logoImage: 'images/logos/logo_magna.png' },
  { name: 'Gestamp', category: 'Tier 1 / Proveedores', note: 'Estampado y carrocería', logoImage: 'images/logos/logo_gestamp.png' },
  { name: 'Benteler', category: 'Tier 1 / Proveedores', note: 'Sistemas de chasis', logoImage: 'images/logos/logo_benteler.png' },
  { name: 'Kirchhoff Automotive', category: 'Tier 1 / Proveedores', note: 'Estructuras vehiculares', logoImage: 'images/logos/logo_kirchhoff.png' },
  { name: 'CIE Pemsa Celaya', category: 'Tier 1 / Proveedores', note: 'Maquinado automotriz', logoImage: 'images/logos/logo_cie_pemsa.png' },
  { name: 'Grupo Antolin', category: 'Tier 1 / Proveedores', note: 'Interiores vehiculares', logoImage: 'images/logos/logo_grupo_antolin.png' },
  { name: 'Kolbenschmidt Pistons', category: 'Tier 1 / Proveedores', note: 'Monitoreo Línea C BRP', logoImage: 'images/logos/logo_kolbenschmidt_pistons.png' },
  { name: 'SMP', category: 'Tier 1 / Proveedores', note: 'Módulos plásticos exteriores', logoImage: 'images/logos/logo_smp.png' },
  { name: 'Foxconn Baja California', category: 'Tier 1 / Proveedores', note: 'Ensamble de alta tecnología', logoImage: 'images/logos/logo_foxconn.png' },
  { name: 'Actemium', category: 'Tier 1 / Proveedores', note: 'Ingeniería eléctrica y control', logoImage: 'images/logos/logo_actemium.png' },
  { name: 'FFT Produktionssysteme', category: 'Tier 1 / Proveedores', note: 'Sistemas de producción automatizados', logoImage: 'images/logos/logo_fft.png' },
  { name: 'King Automation', category: 'Tier 1 / Proveedores', note: 'Automatización y control', logoImage: 'images/logos/logo_king_automation.png' },
  { name: 'Dominion Global', category: 'Tier 1 / Proveedores', note: 'Servicios de ingeniería integral', logoImage: 'images/logos/logo_dominion.png' },
  { name: 'Forza Steel', category: 'Tier 1 / Proveedores', note: 'Tubería y perfiles de acero', logoImage: 'images/logos/logo_forza_steel.png' },
  { name: 'Julian Electric', category: 'Tier 1 / Proveedores', note: 'Arneses y conectores automotrices', logoImage: 'images/logos/logo_julian_electric.png' },
  { name: 'SL Corporation', category: 'Tier 1 / Proveedores', note: 'Sistemas de iluminación y chasis', logoImage: 'images/logos/logo_sl_corporation.png' },
  { name: 'Moresa', category: 'Tier 1 / Proveedores', note: 'Pistones y componentes de motor', logoImage: 'images/logos/logo_moresa.png' },

  // Industrial & Bienes de Consumo
  { name: 'Schneider Electric', category: 'Industrial y Alimentos', note: 'Gestión y control de energía', logoImage: 'images/logos/logo_schneider_electric.png' },
  { name: 'Thermo Fisher Scientific', category: 'Industrial y Alimentos', note: 'Equipamiento de laboratorio', logoImage: 'images/logos/logo_thermo_fisher.png' },
  { name: 'Grupo Bimbo', category: 'Industrial y Alimentos', note: 'Líneas continuas de producción', logoImage: 'images/logos/logo_bimbo.png' },
  { name: 'Grupo Modelo México', category: 'Industrial y Alimentos', note: 'Envasado y embotellado', logoImage: 'images/logos/logo_grupo_modelo.png' },
  { name: 'Panasonic', category: 'Industrial y Alimentos', note: 'Manufactura electrónica', logoImage: 'images/logos/logo_panasonic.png' },
  { name: 'Crown Brand-Building Packaging', category: 'Industrial y Alimentos', note: 'Empaque metálico', logoImage: 'images/logos/logo_crown_packaging.png' },
  { name: 'Owens-Illinois (O-I)', category: 'Industrial y Alimentos', note: 'Envases de vidrio y horneado', logoImage: 'images/logos/logo_owens_illinois.png' },
  { name: 'Mattel', category: 'Industrial y Alimentos', note: 'Inyección y manufactura plástica', logoImage: 'images/logos/logo_mattel.png' },
  { name: 'Amazon', category: 'Industrial y Alimentos', note: 'Centros de distribución y logística', logoImage: 'images/logos/logo_amazon.png' },
  { name: 'Agrichem', category: 'Industrial y Alimentos', note: 'Procesamiento químico industrial', logoImage: 'images/logos/logo_agrichem.png' },
  { name: 'Fago', category: 'Industrial y Alimentos', note: 'Manufactura y distribución', logoImage: 'images/logos/logo_fago.png' },
  { name: 'Eurochem', category: 'Industrial y Alimentos', note: 'Química especializada', logoImage: 'images/logos/logo_eurochem.png' },

  // Sector Público e Infraestructura
  { name: 'SACMEX', category: 'Sector Público e Infraestructura', note: 'Sistema de aguas e infraestructura hidráulica', logoImage: 'images/logos/logo_sacmex.png' },
  { name: 'Gobierno CDMX', category: 'Sector Público e Infraestructura', note: 'Infraestructura urbana y proyectos gubernamentales', logoImage: 'images/logos/logo_cdmx.png' },
  { name: 'IMSS', category: 'Sector Público e Infraestructura', note: 'Infraestructura hospitalaria e instalaciones', logoImage: 'images/logos/logo_imss.png' }
];

export const TECHNICAL_CREDENTIALS = [
  { name: 'AWS - American Welding Society', acronym: 'AWS', description: 'Normativas internacionales de calificación y procesos de soldadura industrial.' },
  { name: 'EWF - European Federation for Welding', acronym: 'EWF', description: 'Estándares europeos de unión de metales y certificación técnica.' },
  { name: 'IIW - International Institute of Welding', acronym: 'IIW', description: 'Acreditación científica y tecnológica de ingeniería de soldadura.' }
];

export const ACADEMIC_ALLIANCES = [
  'Instituto Politécnico Nacional (IPN)',
  'Universidad Nacional Autónoma de México (UNAM)',
  'Tecnológico de Monterrey',
  'Universidad Autónoma de Nuevo León (UANL)'
];

export const CASE_STUDY_VW: CaseStudy = {
  id: 'caso-linea-7-vw',
  traceId: 'CT-022',
  title: 'Turnaround Operativo y Elevación de Productividad en Línea 7 Volkswagen',
  client: 'Volkswagen de México / Proveeduría OEM',
  dateStart: '3 de Septiembre de 2026',
  dateEnd: '10 de Octubre de 2026',
  summary: 'Intervención integral de ingeniería y mantenimiento correctivo/autónomo en una línea de producción automotriz con múltiples estaciones críticas fuera de servicio y paros continuos, transformándola en una celda estable con incremento del 35% en productividad diaria.',
  beforeConditions: [
    'Estación 10.1 Deshabilitada por avería en tarjeta de seguridad y servomotor.',
    'Estación 80.2 Deshabilitada y canibalizada (falta de motores, bombas, herramentales y sensores).',
    'Estación 70.1 Deshabilitada.',
    'Robótica inestable con fallas frecuentes en grippers y colisiones constantes.',
    'Bandas transportadoras entre op 20 a 30 y 30 a 40 reventándose constantemente.',
    'Línea completamente parada por carencia y descontrol de refaccionamiento.',
    'Producción inestable con eventos recurrentes de "cero producción" por paros prolongados.',
    'Cero programas de mantenimiento preventivo aplicados.',
    'Exceso de soluble y viruta derramados en piso de planta generando riesgos operativos.',
    'Ausencia total de reporteo y monitoreo de datos en tiempo real.'
  ],
  todayResults: [
    'Máquinas en color amarillo diagnosticadas con plan de intervención de robótica, herramentales y preventivos.',
    'Seguimiento diario y riguroso de Mantenimiento Preventivo estructurado.',
    'Plan activo para habilitación integral de la estación 80.2 en proceso.',
    'Propuesta externa implementada para ajuste y liberación inmediata de la estación 70.1.',
    'Ingeniería Industrial: estabilización del promedio a 1,550 – 1,600 unidades diarias, con picos de 1,800 unidades.',
    'Diagnósticos técnicos de alta precisión que permitieron aislar y erradicar las causas raíz de paros.',
    'Representación visual de planta más efectiva en situaciones actuales, inventarios y planes de producción.'
  ],
  productivityIncrease: '+35%',
  unitsDaily: '1,550 a 1,800 piezas / día',
  shiftStructure: 'Personal especialista electromecánico cubriendo los 3 turnos (6 operativos por turno, 24h x 7 días, esquema cubre descanso).',
  diagramImage: '/images/optimized/case_vw_linea7_antes_hoy.png',
  dashboardImage: '/images/optimized/case_dashboard_oee_realtime.png'
};

export const TURNAROUND_SCOPE: TurnaroundScope = {
  traceId: 'CT-026',
  duration: 'Servicio mínimo en bloques de 2.5 meses',
  teamAllocation: 'Equipo especializado mínimo de 4 a 6 personas + 1 Consultor Senior asignado',
  guarantee: 'Garantía de Productividad Contractual: Actual + X% (aumento garantizado sobre línea base)',
  diagnosticsGuarantee: 'Diagnóstico => Propuesta de Solución: Actual + X% garantizado',
  included: [
    'Alcance integral desde pie de máquina hasta salida de pieza fabricada / maquinada',
    'Herramienta propia de monitoreo de KPIs en vivo (Dashboard IIoT)',
    'Soporte técnico y supervisión operativa 24 horas',
    'Gestión de proyecto estructurada bajo estándar PMI con cronogramas Gantt',
    'Servicio especializado de Metrología dimensional y verificación',
    'Ingenierías multidisciplinarias en sitio (Mecánica, Eléctrica, Control y Robótica)',
    'Ingeniería inversa para piezas críticas y herramentales',
    'LADM y Análisis Six Sigma según los requerimientos de la línea',
    'Herramental mecánico básico suministrado por la consultora',
    'Data analysis continuo de estabilidad operativa'
  ],
  notIncluded: [
    'Periféricos de planta matriz (suministro de aire comprimido, agua, energía eléctrica general)',
    'Material fuera de especificación proveniente de operaciones previas',
    'Automatización de nuevas celdas completas o Re-layout arquitectónico de nave (cotizable por separado)',
    'Nuevos equipos mayores, retrofits de gabinetes completos y refacciones de sustitución directa',
    'Recursos de manufactura propios del cliente (operadores de línea, personal de calidad del cliente, set ups de producto base)'
  ]
};

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'gildardo-torres',
    traceId: 'CT-009',
    name: 'Ing. Gildardo Torres',
    role: 'Innovation & Technology Director',
    division: 'Transformación Industrial / Innovación Tecnológica',
    phone: '+52 81 1692 9019 / 55 3116 1334',
    email: 'gtorres@vcgcontinental.com',
    image: '/images/optimized/team_gildardo_torres.png',
    imageAlt: 'Ing. Gildardo Torres con equipo de protección personal en piso de planta industrial',
    bio: 'Director de Innovación y Tecnología con amplia trayectoria en transformación operativa de líneas de manufactura, automatización de celdas robotizadas, diagnóstico de sistemas complejos y programas de reducción de costos mediante tecnología aplicada.',
    specialties: ['Automatización y Robótica', 'Transformación Operativa', 'Digital Twin', 'Optimización Energética'],
    education: ['Ingeniería Especializada', 'Respaldo Académico IPN / Tec de Monterrey']
  },
  {
    id: 'jose-antonio-de-jesus',
    traceId: 'CT-014',
    name: 'José Antonio de Jesús Galicia',
    role: 'Chief Operating Officer (COO)',
    division: 'Dirección de Operaciones y Automatización Avanzada',
    phone: '+52 222 789 6404',
    email: 'dejesus.antonio@hcaa.com.mx',
    image: '/images/optimized/team_jose_antonio_de_jesus.png',
    imageAlt: 'José Antonio de Jesús Galicia, Chief Operating Officer de Director Consulting Group',
    bio: 'Director de Operaciones a cargo de la ejecución de programas de turnaround industrial, modernización de celdas productivas, gestión de proyectos llave en mano y aseguramiento del cumplimiento de KPIs contractuales en plantas del sector automotriz e industrial.',
    specialties: ['Gestión de Operaciones', 'Turnaround de Celdas', 'Control de Procesos', 'Liderazgo de Proyectos Industriales'],
    education: ['Ingeniería en Automatización', 'Sistemas de Calidad']
  },
  {
    id: 'francisco-heredia',
    traceId: 'CT-010',
    name: 'Ing. Francisco Heredia',
    role: 'Industrial Director',
    division: 'Dirección Industrial y Manufactura',
    phone: '+52 81 2096 9692 / 55 3116 1334',
    email: '[Consultar correo institucional desde el documento]',
    image: '/images/optimized/team_francisco_heredia.png',
    imageAlt: 'Francisco Heredia, Director Industrial',
    bio: 'Especialista en dirección industrial enfocado en optimización de layouts, administración de cuadrillas técnicas en piso, balanceo de líneas y estandarización de procesos de manufactura pesada y automotriz.',
    specialties: ['Dirección Industrial', 'Balanceo de Líneas', 'Lean Manufacturing', 'Capacidad Instalada'],
    education: ['Ingeniería Industrial']
  },
  {
    id: 'francisco-alvarez',
    traceId: 'CT-012',
    name: 'Ing. Francisco Alvarez',
    role: 'Sr. Quality Manager',
    division: 'Aseguramiento y Gestión de Calidad Industrial',
    phone: '+52 81 1170 1791',
    email: 'falvarez@vcgcontinental.com',
    image: '/images/optimized/team_francisco_alvarez.png',
    imageAlt: 'Francisco Alvarez, Sr. Quality Manager',
    bio: 'Líder de aseguramiento de calidad con profunda experiencia en análisis estadístico Six Sigma, resolución de problemas bajo metodologías 8D, implementación de sistemas de control metrológico y reducción drástica de scrap en procesos de mecanizado.',
    specialties: ['Six Sigma Black Belt', 'Control Metrológico', 'Reducción de Scrap', 'Auditorías de Calidad'],
    education: ['Ingeniería con Especialidad en Calidad']
  },
  {
    id: 'fernando-martinez',
    traceId: 'CT-013',
    name: 'Ing. Fernando Martinez',
    role: 'Metallurgy & Materials Consultant',
    division: 'Consultoría en Metalurgia, Materiales y Soldadura',
    phone: '+52 81 2193 5521',
    email: 'fmartinez@vcgcontinental.com',
    image: '/images/optimized/team_fernando_martinez.png',
    imageAlt: 'Fernando Martinez, Consultor en Metalurgia y Materiales',
    bio: 'Consultor senior en metalurgia, caracterización de aleaciones, optimización de vida útil de herramentales y procesos de unión por soldadura calificados bajo códigos AWS, EWF e IIW.',
    specialties: ['Metalurgia Física', 'Tratamientos Térmicos', 'Análisis de Falla de Materiales', 'Soldadura Avanzada'],
    education: ['Ingeniería Metalúrgica y de Materiales', 'Certificaciones Internacionales']
  },
  {
    id: 'frente-juridico',
    traceId: 'CT-011',
    name: 'Frente Jurídico (Lic. Alvaro Ramirez / Lic. Francisco Matias)',
    role: 'Legal & Compliance Directorate',
    division: 'Dirección Jurídica, Cumplimiento Normativo y STPS',
    phone: '[Consultar teléfono desde el documento]',
    email: '[Consultar correo desde el documento]',
    image: '/images/optimized/team_frente_juridico.png',
    imageAlt: 'Licenciados del Frente Jurídico de Director Consulting Group',
    bio: 'Gabinete legal integrado a la consultoría para asegurar el blindaje contractual de las intervenciones, cumplimiento de regulaciones laborales, normativas de seguridad e higiene STPS y protección de propiedad intelectual en desarrollos de ingeniería.',
    specialties: ['Derecho Corporativo e Industrial', 'Cumplimiento STPS', 'Contratos de Nivel de Servicio (SLA)', 'Propiedad Intelectual'],
    education: ['Licenciatura en Derecho', 'Especialidades en Derecho Laboral y Corporativo']
  }
];

export const CAPABILITIES_LIST = [
  { title: 'Consultoría Manufactura & Supply Chain', description: 'Optimización de flujo de materiales, herramientas de monitoreo en tiempo real sin costo adicional.' },
  { title: 'Iron-Aluminum Casting', description: 'Cálculo, moldeo y control de calidad en piezas fundidas de hierro y aluminio.' },
  { title: 'Conventional & CNC Machining', description: 'Maquinado de precisión para herramentales, dispositivos de ensamble y componentes críticos.' },
  { title: 'Warehousing & Logística Interna', description: 'Diseño y control de inventarios pie de máquina y amortiguadores de línea.' },
  { title: 'Programming & PLC / SCADA', description: 'Desarrollo de lógica para controladores industriales, interfaces HMI y sistemas SCADA.' },
  { title: '3D CAD Design', description: 'Modelado paramétrico de alta definición, ensamble virtual y verificación de cinemática.' },
  { title: 'LADM (Lean Agile Development)', description: 'Metodología acelerada de despliegue de soluciones técnicas en piso.' },
  { title: 'Program Management (PMI)', description: 'Gestión rigurosa de cronogramas, análisis de riesgos y administración de recursos.' },
  { title: 'Industrial Welding', description: 'Procesos calificados bajo normativas internacionales AWS, EWF e IIW.' }
];
