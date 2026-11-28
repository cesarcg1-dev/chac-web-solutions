export type ViewId =
  | 'inicio'
  | 'servicios'
  | 'soluciones'
  | 'proyectos'
  | 'nosotros'
  | 'contacto';

export interface NavItem {
  id: ViewId;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  graphicType:
    | 'presence'
    | 'marketing'
    | 'commerce'
    | 'management'
    | 'analytics'
    | 'automation';
}

export interface SolutionItem {
  id: string;
  index: string;
  need: string;
  explanation: string;
  deliverable: string;
  serviceId: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  solutionType: string;
  category: 'comercio' | 'gestion' | 'marketplace';
  status: 'Demostrativo';
  image: string;
  fallbackTone: string;
  mockupSubtitle: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'nosotros', label: 'Nosotros' },
];

export const HERO_IMAGE = '/src/assets/images/hero_studio_mockups_1795820431994.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'diseno-presencia-digital',
    number: '01.',
    title: 'Diseño y presencia digital',
    description: 'Páginas web, identidad corporativa, logotipos e imágenes.',
    graphicType: 'presence',
  },
  {
    id: 'marketing-publicidad',
    number: '02.',
    title: 'Marketing y publicidad',
    description: 'Campañas, promociones, temporadas y redes sociales.',
    graphicType: 'marketing',
  },
  {
    id: 'comercio-ventas',
    number: '03.',
    title: 'Comercio y ventas',
    description: 'Catálogos, tiendas en línea y herramientas comerciales.',
    graphicType: 'commerce',
  },
  {
    id: 'aplicaciones-gestion-empresarial',
    number: '04.',
    title: 'Aplicaciones y gestión empresarial',
    description: 'Sistemas administrativos, inventarios y digitalización de operaciones.',
    graphicType: 'management',
  },
  {
    id: 'analitica-optimizacion',
    number: '05.',
    title: 'Analítica y optimización',
    description: 'Estadísticas, indicadores, seguimiento y reportes de resultados.',
    graphicType: 'analytics',
  },
  {
    id: 'automatizacion-soporte',
    number: '06.',
    title: 'Automatización y soporte',
    description: 'Inteligencia artificial, integraciones, mantenimiento y asistencia técnica.',
    graphicType: 'automation',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'presencia-internet',
    index: '01',
    need: 'Tener presencia profesional en Internet',
    explanation:
      'Proyecta una imagen confiable y clara para que tus clientes encuentren tu negocio, comprendan lo que ofreces y te contacten sin fricción desde cualquier dispositivo.',
    deliverable: 'Sitio web institucional y arquitectura de marca coherente',
    serviceId: 'diseno-presencia-digital',
  },
  {
    id: 'mostrar-productos',
    index: '02',
    need: 'Mostrar productos y servicios',
    explanation:
      'Organiza tu catálogo con fichas claras, categorías comprensibles y especificaciones ordenadas para facilitar la consulta antes de cotizar o comprar.',
    deliverable: 'Catálogos interactivos y tiendas en línea estructuradas',
    serviceId: 'comercio-ventas',
  },
  {
    id: 'conseguir-clientes',
    index: '03',
    need: 'Conseguir nuevos clientes',
    explanation:
      'Alinea tus campañas comerciales, promociones de temporada y puntos de contacto directo para convertir visitantes interesados en conversaciones reales de venta.',
    deliverable: 'Campañas digitales y páginas enfocadas en conversión',
    serviceId: 'marketing-publicidad',
  },
  {
    id: 'organizar-operaciones',
    index: '04',
    need: 'Organizar operaciones',
    explanation:
      'Sustituye hojas dispersas y seguimiento manual por herramientas a la medida que centralizan órdenes, inventarios, solicitudes y tareas del equipo.',
    deliverable: 'Aplicaciones administrativas y flujos de trabajo internos',
    serviceId: 'aplicaciones-gestion-empresarial',
  },
  {
    id: 'automatizar-tareas',
    index: '05',
    need: 'Automatizar tareas',
    explanation:
      'Conecta formularios, notificaciones, catálogos y flujos repetitivos con integraciones estables y soporte técnico continuo para ahorrar tiempo operativo.',
    deliverable: 'Integraciones entre herramientas y asistencia técnica',
    serviceId: 'automatizacion-soporte',
  },
  {
    id: 'medir-resultados',
    index: '06',
    need: 'Medir resultados comerciales',
    explanation:
      'Visualiza qué productos despiertan mayor interés, de dónde llegan tus solicitudes y qué canales responden mejor para tomar decisiones informadas.',
    deliverable: 'Tableros de indicadores y reportes periódicos claros',
    serviceId: 'analitica-optimizacion',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '16wood',
    name: '16Wood',
    description: 'Sitio comercial y catálogo de productos de madera.',
    solutionType: 'Sitio comercial y catálogo digital',
    category: 'comercio',
    status: 'Demostrativo',
    image: '/src/assets/images/project_16wood_1795820431890.jpg',
    fallbackTone: 'from-[#E8D9C5] to-[#D4BE9E]',
    mockupSubtitle: 'Catálogo arquitectónico de maderas y acabados',
  },
  {
    id: 'maquina-util',
    name: 'Máquina Útil',
    description: 'Marketplace de maquinaria industrial.',
    solutionType: 'Marketplace B2B industrial',
    category: 'marketplace',
    status: 'Demostrativo',
    image: '/src/assets/images/project_maquina_util_1795820433921.jpg',
    fallbackTone: 'from-[#173B53] to-[#347F9D]',
    mockupSubtitle: 'Plataforma de publicación y cotización de equipos',
  },
  {
    id: 'mtto-mex',
    name: 'MTTO Mex',
    description: 'Sistema de gestión de solicitudes y servicios de mantenimiento.',
    solutionType: 'Sistema de gestión operativa',
    category: 'gestion',
    status: 'Demostrativo',
    image: '/src/assets/images/project_mtto_mex_1795820433387.jpg',
    fallbackTone: 'from-[#347F9D] to-[#78866A]',
    mockupSubtitle: 'Control de órdenes, equipos y programación técnica',
  },
  {
    id: 'to-do-f1',
    name: 'To-Do-F1',
    description: 'Aplicación de administración y seguimiento de tareas.',
    solutionType: 'Aplicación de productividad y control',
    category: 'gestion',
    status: 'Demostrativo',
    image: '/src/assets/images/project_todo_f1_1795820434334.jpg',
    fallbackTone: 'from-[#12364A] to-[#43352F]',
    mockupSubtitle: 'Tablero operativo de pendientes y entregables',
  },
  {
    id: 'ruta-4x4',
    name: 'RUTA 4X4',
    description: 'Tienda digital de accesorios para vehículos 4x4.',
    solutionType: 'Comercio electrónico especializado',
    category: 'comercio',
    status: 'Demostrativo',
    image: '/src/assets/images/project_ruta_4x4_1795820434747.jpg',
    fallbackTone: 'from-[#43352F] to-[#C76F4B]',
    mockupSubtitle: 'Tienda digital con filtro por equipamiento y vehículo',
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Filosofía de trabajo',
    body: 'Trabajamos con orden, comunicación directa y claridad técnica. Cada proyecto inicia entendiendo la operación real del negocio antes de diseñar pantallas o escribir código.',
  },
  {
    index: '02',
    title: 'Compromiso con los clientes',
    body: 'Construimos soluciones comprensibles para quienes las operan todos los días, evitando dependencias innecesarias o herramientas que nadie utiliza.',
  },
  {
    index: '03',
    title: 'Enfoque en soluciones prácticas',
    body: 'Priorizamos funcionalidades que resuelven cuellos de botella concretos: mostrar mejor un catálogo, ordenar solicitudes o facilitar el primer contacto comercial.',
  },
  {
    index: '04',
    title: 'Desarrollo progresivo',
    body: 'Diseñamos plataformas preparadas para crecer por etapas. Puedes comenzar con una presencia comercial sólida e incorporar módulos operativos conforme tu negocio lo requiera.',
  },
  {
    index: '05',
    title: 'Tecnología aplicada a necesidades reales',
    body: 'Seleccionamos la herramienta digital adecuada para cada comercio, taller, distribuidor o empresa de servicios, manteniendo siempre simplicidad en el uso diario.',
  },
];

export const AZUL_PROFESIONAL_PALETTE = [
  { name: 'Azul petróleo oscuro', hex: '#12364A', role: 'Estructura base y contraste principal' },
  { name: 'Azul profundo', hex: '#173B53', role: 'Cuerpo geométrico dominante' },
  { name: 'Azul medio', hex: '#347F9D', role: 'Facetas interiores y transición' },
  { name: 'Azul claro', hex: '#82C4D9', role: 'Luz digital y trazos de conexión' },
  { name: 'Verde acento', hex: '#83A94B', role: 'Nodo de enlace geométrico' },
  { name: 'Verde lima suave', hex: '#A0B85B', role: 'Destello de acento interior' },
  { name: 'Blanco', hex: '#FFFFFF', role: 'Espacio negativo y versión oscura' },
];

export const TIERRA_MODERNA_PALETTE = [
  { name: 'Crema', hex: '#F7F1E8', role: 'Lienzo dominante cálido' },
  { name: 'Marfil', hex: '#FFFDF8', role: 'Superficies y tarjetas limpias' },
  { name: 'Arena', hex: '#E8D9C5', role: 'Bordes sutiles y divisiones' },
  { name: 'Topo', hex: '#B5A18C', role: 'Detalles arquitectónicos' },
  { name: 'Café oscuro', hex: '#43352F', role: 'Titulares editoriales' },
  { name: 'Carbón', hex: '#292725', role: 'Texto principal y bloques oscuros' },
  { name: 'Verde olivo', hex: '#78866A', role: 'Acento orgánico sereno' },
  { name: 'Verde salvia', hex: '#A8B79A', role: 'Superficies suaves de apoyo' },
  { name: 'Terracota', hex: '#C76F4B', role: 'Acción editorial cálida' },
  { name: 'Mostaza', hex: '#D6A94D', role: 'Énfasis sutil complementario' },
];

// Datos reales de contacto publicados en el pie de página. Fuente: Docs/DATOSREALES.md.
export const CONTACT_DETAILS = {
  name: 'Cesar Cabrera',
  whatsappDisplay: '811 1917 150',
  whatsappE164: '5281111917150',
  email: 'cesarcg1@gmail.com',
  address:
    'Emancipacion Proletaria No. 1835, Colonia CROC, Monterrey, Nuevo León, México',
};

// Configuración preparada para integración posterior.
// whatsappPhoneE164 sigue vacío: activar ese canal en Contacto es la mejora M-04.
export const CONTACT_INTEGRATION_CONFIG = {
  whatsappPhoneE164: '', // Asignar aquí el número oficial sin "+" (ej. "521...") al publicar
  quoteEndpoint: '/api/cotizacion', // Endpoint preparado para integración en servidor
};
