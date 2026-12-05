import {
  User,
  NewsArticle,
  CommunityMeeting,
  WasteCollectionStatus,
  ServiceNotice,
  CitizenReport,
  MunicipalProcedure,
  NotificationItem,
  TriviaQuestion,
  ServiceReview
} from '../types';

export const initialCurrentUser: User = {
  id: 'usr-001',
  name: 'Alejandro Gabriel García',
  email: 'alejandro.garcia@comunidad.gob.pa',
  role: 'citizen',
  phone: '+507 6890-4412',
  cedula: '2-748-1923',
  sector: 'Olá Centro (Cabecera)',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
};

export const initialAdminUser: User = {
  id: 'admin-001',
  name: 'Licda. María Elena Castillero',
  email: 'admin@ola.gob.pa',
  role: 'admin',
  phone: '+507 997-8102',
  cedula: '2-105-884',
  sector: 'Alcaldía Municipal de Olá',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
};

export const initialNews: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Inauguración del Nuevo Espacio Verde Inteligente',
    summary: 'Hoy celebramos la apertura oficial del Parque Central, equipado con sensores de humedad para riego eficiente y áreas de recreación comunitaria.',
    content: `El Municipio de Olá, en conjunto con el Comité de Desarrollo Comunitario, inauguró formalmente la remodelación del Parque Central de Olá, ahora convertido en el primer "Espacio Verde Inteligente" de la provincia de Coclé.
    
El proyecto incluye:
- Sistema automatizado de riego por goteo alimentado por energía solar.
- Nueva iluminación LED de bajo consumo con sensores de presencia nocturna.
- Zona de juegos infantiles con materiales reciclados de alta resistencia.
- Estación de recarga comunitaria y punto de acceso Wi-Fi gratuito para estudiantes.

Invitamos a toda la comunidad a disfrutar y cuidar estas nuevas instalaciones que representan un paso firme hacia un distrito más verde y moderno.`,
    category: 'Obras',
    author: 'Alcaldía de Olá',
    date: '15 de Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80',
    status: 'published',
    isFeatured: true,
    views: 482,
    likes: 89,
    tags: ['Parque', 'Sostenibilidad', 'Obras', 'Tecnología']
  },
  {
    id: 'news-2',
    title: 'Mantenimiento Preventivo de Luminarias Públicas',
    summary: 'Se realizarán trabajos preventivos en el alumbrado público en el sector de Los Picachos, El Palmar y La Pava.',
    content: `La cuadrilla de electricidad municipal estará desplegada durante toda la semana para atender reportes ciudadanos de bombillas quemadas y mejorar la visibilidad en calles secundarias. Se reemplazarán más de 65 luminarias por tecnología LED de alta luminosidad. Si notas una lámpara con fallas en tu sector, puedes reportarla directamente desde el módulo de reportes.`,
    category: 'Servicios',
    author: 'Departamento de Obras Públicas',
    date: '12 de Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 230,
    likes: 45,
    tags: ['Alumbrado', 'Seguridad', 'Mantenimiento']
  },
  {
    id: 'news-3',
    title: 'Feria de Productores y Artesanos Locales de Olá',
    summary: 'Regresa la feria artesanal y agrícola a la plaza principal este sábado. Apoya a los productores de naranjas, café y artesanías de la región.',
    content: `Este sábado desde las 7:00 a.m. se llevará a cabo la gran Feria de Productores de Olá. Más de 30 campesinos y artesanos de El Copé, El Picacho y La Pava ofrecerán productos frescos a precios populares, gastronomía típica como bollos y sancocho, y música tradicional. ¡Ven con tu familia y apoya el consumo local!`,
    category: 'Cultura',
    author: 'Comité de Turismo y Cultura',
    date: '08 de Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 312,
    likes: 74,
    tags: ['Feria', 'Economía', 'Artesanía', 'Coclé']
  },
  {
    id: 'news-4',
    title: 'Campaña de Reciclaje Intensiva: Cuida los Ríos y Cascadas',
    summary: 'Únete a tus vecinos para limpiar el sendero hacia la cascada Los Chorros de Olá y clasificar residuos plásticos.',
    content: `Con el apoyo del Ministerio de Ambiente y grupos juveniles locales, este domingo realizaremos una jornada masiva de limpieza y concientización ambiental. Punto de encuentro: Escuela Primaria de Olá a las 8:00 a.m. Se entregarán guantes, bolsas ecológicas e hidratación a los voluntarios participantes.`,
    category: 'Ambiente',
    author: 'Dirección de Gestión Ambiental',
    date: '04 de Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 195,
    likes: 52,
    tags: ['Reciclaje', 'Ambiente', 'Voluntariado', 'Turismo']
  }
];

export const initialMeetings: CommunityMeeting[] = [
  {
    id: 'meet-1',
    title: 'Asamblea General Anual 2026',
    description: 'Rendición de cuentas de la Junta Comunal, priorización del presupuesto participativo para obras viales y mejoras en el acueducto rural.',
    date: 'Sábado, 24 de Agosto, 2026',
    time: '10:00 AM - 12:30 PM',
    location: 'Salón de Usos Múltiples, Bloque A',
    quorum: 120,
    attendees: ['usr-001', 'usr-002', 'usr-003', 'usr-005', 'usr-008'],
    status: 'programada',
    category: 'Asamblea General',
    isHighlighted: true,
    proposedBy: 'Junta Comunal de Olá'
  },
  {
    id: 'meet-2',
    title: 'Comité de Vigilancia Vecinal - Zona Centro',
    description: 'Coordinación con la Policía Nacional y vecinos para patrullajes preventivos e instalación de cámaras de seguridad vecinal.',
    date: 'Miércoles, 28 de Agosto, 2026',
    time: '07:00 PM',
    location: 'Plaza Central (Al aire libre)',
    quorum: 45,
    attendees: ['usr-001', 'usr-004'],
    status: 'programada',
    category: 'Seguridad',
    isHighlighted: false,
    proposedBy: 'Vecinos de Olá Centro'
  },
  {
    id: 'meet-3',
    title: 'Comité de Salud y Prevención de Dengue',
    description: 'Organización comunitaria de fumigación y eliminación de criaderos de mosquitos en conjunto con el MINSA Coclé.',
    date: 'Viernes, 30 de Agosto, 2026',
    time: '04:30 PM',
    location: 'Centro de Salud de Olá',
    quorum: 30,
    attendees: ['usr-002', 'usr-006'],
    status: 'programada',
    category: 'Salud y Ambiente',
    isHighlighted: false,
    proposedBy: 'MINSA Región Coclé'
  }
];

export const initialWasteStatus: WasteCollectionStatus = {
  nextDate: 'Mañana, 08:30 AM',
  timeWindow: '08:30 AM - 12:00 PM',
  wasteType: 'Orgánico e Inorgánico No Reciclable',
  sector: 'Zona A-4 · Calle Los Fresnos y Av. Principal',
  routeId: 'RUTA-OLA-04',
  truckStatus: 'EN RUTA',
  truckLocation: {
    lat: 8.4235,
    lng: -80.6472,
    street: 'Av. Los Picachos con Calle 3ra Este'
  },
  lastUpdate: 'Hace 3 minutos',
  routes: [
    {
      id: 'RUTA-OLA-01',
      sectorName: 'Olá Centro (Casco Antiguo y Plaza)',
      days: ['Lunes', 'Miércoles', 'Viernes'],
      schedule: '07:00 AM - 11:00 AM',
      wasteType: 'Orgánico / Común',
      truckId: 'CAM-01',
      driverName: 'Eusebio Morales',
      status: 'Activa'
    },
    {
      id: 'RUTA-OLA-02',
      sectorName: 'El Picacho y Vía Cascada',
      days: ['Martes', 'Jueves'],
      schedule: '08:00 AM - 12:00 PM',
      wasteType: 'Inorgánico Reciclable y Común',
      truckId: 'CAM-02',
      driverName: 'Rubén Cedeño',
      status: 'Activa'
    },
    {
      id: 'RUTA-OLA-03',
      sectorName: 'La Pava y El Palmar',
      days: ['Miércoles', 'Sábado'],
      schedule: '01:00 PM - 05:00 PM',
      wasteType: 'General',
      truckId: 'CAM-01',
      driverName: 'Eusebio Morales',
      status: 'Pendiente'
    },
    {
      id: 'RUTA-OLA-04',
      sectorName: 'Zona A-4 · Calle Los Fresnos y Av. Principal',
      days: ['Lunes', 'Jueves'],
      schedule: '08:30 AM - 12:00 PM',
      wasteType: 'Orgánico e Inorgánico No Reciclable',
      truckId: 'CAM-03',
      driverName: 'Manuel Santana',
      status: 'Activa'
    }
  ]
};

export const initialServiceNotices: ServiceNotice[] = [
  {
    id: 'notice-1',
    title: 'Reparación de tuberías en la calle principal',
    description: 'Corte temporal de suministro de agua potable por reparación urgente de matriz en Calle Principal, altura de la Farmacia Municipal. Duración estimada: 3 horas.',
    serviceType: 'agua',
    severity: 'alta',
    date: 'Hoy',
    time: '02:00 PM - 05:00 PM',
    affectedSector: 'Olá Centro y Calle Principal',
    status: 'activo',
    contactPhone: '997-8140'
  },
  {
    id: 'notice-2',
    title: 'Mantenimiento en Subestación Eléctrica Rural',
    description: 'Trabajos de poda preventiva cerca de líneas de media tensión. Posibles bajas de tensión en sectores aledaños.',
    serviceType: 'alumbrado',
    severity: 'media',
    date: 'Mañana',
    time: '09:00 AM - 11:30 AM',
    affectedSector: 'El Copé y Los Picachos',
    status: 'programado',
    contactPhone: '997-8141'
  },
  {
    id: 'notice-3',
    title: 'Ajuste de Horario en Transporte Olá - Penonomé',
    description: 'Se incorporan dos frecuencias adicionales de chivas y microbuses los fines de semana debido a la temporada agrícola.',
    serviceType: 'transporte',
    severity: 'baja',
    date: 'Esta semana',
    affectedSector: 'Terminal Municipal de Olá',
    status: 'activo',
    contactPhone: '997-8155'
  }
];

export const initialReports: CitizenReport[] = [
  {
    id: 'rep-001',
    code: 'REP-2026-081',
    type: 'Basura y Desechos',
    category: 'Basura',
    description: 'Acumulación de bolsas plásticas y ramas secas en la esquina de la Calle Las Flores que obstruyen el paso peatonal.',
    photoUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
    location: 'Calle Las Flores, esq. Av. San Antonio, Olá Centro',
    coords: { lat: 8.4218, lng: -80.6485 },
    status: 'resuelto',
    createdAt: '10/05/2026',
    citizenName: 'Alejandro Gabriel García',
    citizenEmail: 'alejandro.garcia@comunidad.gob.pa',
    citizenPhone: '+507 6890-4412',
    notes: [
      { id: 'n-1', date: '10/05/2026', author: 'Sistema', comment: 'Reporte recibido y asignado a Cuadrilla de Aseo.', statusChange: 'pendiente' },
      { id: 'n-2', date: '11/05/2026', author: 'Capataz E. Morales', comment: 'Camión recolector pasó a recoger el montículo.', statusChange: 'en_proceso' },
      { id: 'n-3', date: '11/05/2026', author: 'Aseo Municipal', comment: 'Área completamente despejada y limpia.', statusChange: 'resuelto' }
    ]
  },
  {
    id: 'rep-002',
    code: 'REP-2026-084',
    type: 'Alumbrado Público',
    category: 'Alumbrado',
    description: 'Luminaria pública parpadeando continuamente y apagándose por ratos frente al parque infantil.',
    photoUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
    location: 'Frente al Parque Infantil, Calle 2da Norte',
    coords: { lat: 8.4242, lng: -80.6461 },
    status: 'en_proceso',
    createdAt: '13/05/2026',
    citizenName: 'Carmen Rosas',
    citizenEmail: 'carmen.rosas@gmail.com',
    citizenPhone: '+507 6621-9988',
    notes: [
      { id: 'n-4', date: '13/05/2026', author: 'Sistema', comment: 'Reporte registrado y validado por coordenadas GPS.', statusChange: 'pendiente' },
      { id: 'n-5', date: '14/05/2026', author: 'Ing. Eléctrico Municipal', comment: 'Cuadrilla enviada con repuesto de fotocelda LED.', statusChange: 'en_proceso' }
    ]
  },
  {
    id: 'rep-003',
    code: 'REP-2026-089',
    type: 'Vialidad y Calles',
    category: 'Calles',
    description: 'Bache de gran profundidad en la curva de acceso al mirador de Los Picachos. Peligro de daño a vehículos y motocicletas.',
    photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80',
    location: 'Vía hacia Los Picachos, Km 2.4',
    coords: { lat: 8.4285, lng: -80.6430 },
    status: 'pendiente',
    createdAt: '15/05/2026',
    citizenName: 'Alejandro Gabriel García',
    citizenEmail: 'alejandro.garcia@comunidad.gob.pa',
    citizenPhone: '+507 6890-4412',
    notes: [
      { id: 'n-6', date: '15/05/2026', author: 'Sistema', comment: 'Reporte en cola de inspección vial.', statusChange: 'pendiente' }
    ]
  },
  {
    id: 'rep-004',
    code: 'REP-2026-092',
    type: 'Fuga de Agua Potable',
    category: 'Agua',
    description: 'Fuga de agua potable brotando del pavimento cerca de la escuela primaria. El agua corre hacia la cuneta.',
    photoUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
    location: 'Calle de la Escuela Primaria, casa #45',
    coords: { lat: 8.4229, lng: -80.6499 },
    status: 'en_proceso',
    createdAt: '15/05/2026',
    citizenName: 'Prof. Mario Villarreal',
    citizenEmail: 'mario.villarreal@meduca.gob.pa',
    citizenPhone: '+507 6712-3300',
    notes: [
      { id: 'n-7', date: '15/05/2026', author: 'Sistema', comment: 'Reporte enviado con carácter de urgencia.', statusChange: 'pendiente' },
      { id: 'n-8', date: '15/05/2026', author: 'Técnico Acueductos', comment: 'Válvula sectorial cerrada provisionalmente para reemplazo de niple.', statusChange: 'en_proceso' }
    ]
  }
];

export const initialProcedures: MunicipalProcedure[] = [
  {
    id: 'tram-1',
    title: 'Paz y Salvo Municipal',
    description: 'Certificado oficial emitido por la Tesorería Municipal de Olá que acredita no mantener deudas de tasas comunitarias.',
    category: 'Certificaciones',
    fee: 2.50,
    requirements: ['Copia de cédula', 'Número de finca o cuenta municipal', 'Estar al día con la tasa de aseo'],
    deliveryDays: 1,
    onlineAvailable: true,
    iconName: 'FileCheck'
  },
  {
    id: 'tram-2',
    title: 'Permiso de Uso de Instalaciones Comunitarias',
    description: 'Reserva y autorización formal para el uso de la cancha deportiva techada o el Salón de Usos Múltiples de Olá.',
    category: 'Instalaciones',
    fee: 5.00,
    requirements: ['Solicitud escrita con motivo y fecha', 'Copia de cédula del responsable', 'Compromiso de aseo y orden'],
    deliveryDays: 2,
    onlineAvailable: true,
    iconName: 'Building'
  },
  {
    id: 'tram-3',
    title: 'Kit de Bolsas y Guía de Reciclaje Vecinal',
    description: 'Paquete de 15 bolsas ecológicas biodegradables con código de colores (verde para orgánico, azul para reciclable) y manual ilustrado.',
    category: 'Servicios Especiales',
    fee: 3.00,
    requirements: ['Comprobante de domicilio en el Distrito de Olá'],
    deliveryDays: 1,
    onlineAvailable: true,
    iconName: 'Recycle'
  },
  {
    id: 'tram-4',
    title: 'Permiso de Construcción Menor y Reparaciones',
    description: 'Autorización para remodelaciones de fachadas, muros perimetrales o anexos residenciales que no afecten estructuras principales.',
    category: 'Permisos',
    fee: 10.00,
    requirements: ['Croquis del proyecto', 'Título de propiedad o derecho posesorio', 'Copia de cédula'],
    deliveryDays: 3,
    onlineAvailable: true,
    iconName: 'Hammer'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Corte Programado de Agua',
    message: 'Hoy a partir de las 02:00 PM se realizarán reparaciones en la red principal de Olá Centro. Tome precauciones.',
    date: 'Hoy',
    time: '12:30 PM',
    type: 'alerta',
    read: false,
    targetSector: 'Olá Centro'
  },
  {
    id: 'notif-2',
    title: 'Nueva Asamblea General Programada',
    message: 'Se ha convocado a la Asamblea General 2026 para el sábado 24 de agosto. Confirma tu asistencia.',
    date: 'Ayer',
    time: '04:15 PM',
    type: 'reunion',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Actualización de Reporte #REP-2026-081',
    message: 'Tu reporte sobre basura en Calle Las Flores ha sido marcado como "Resuelto". Gracias por tu colaboración.',
    date: '11 May',
    time: '09:00 AM',
    type: 'reporte',
    read: true
  },
  {
    id: 'notif-4',
    title: 'Nueva Noticia Publicada',
    message: 'Lee sobre la inauguración del Parque Central Inteligente en la sección de Novedades.',
    date: '15 May',
    time: '10:00 AM',
    type: 'noticia',
    read: true
  }
];

export const initialTriviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: '¿Cuál es el principal atractivo natural icónico y cerros característicos que distinguen al Distrito de Olá en Coclé?',
    options: ['Cerro Gaital', 'Los Picachos de Olá', 'Volcán Barú', 'Cerro Ancón'],
    correctAnswer: 1,
    explanation: 'Los Picachos de Olá son impresionantes formaciones rocosas puntiagudas que se alzan sobre el valle, siendo el símbolo natural más representativo del distrito.',
    category: 'Historia y Geografía de Olá'
  },
  {
    id: 2,
    question: 'En la separación domiciliaria de basura, ¿en qué bolsa o contenedor deben depositarse las cáscaras de frutas y restos de comida?',
    options: ['Residuos Reciclables de Plástico', 'Residuos Orgánicos', 'Residuos Peligrosos', 'Contenedor Gris'],
    correctAnswer: 1,
    explanation: 'Los restos de alimentos son residuos orgánicos que pueden compostarse para enriquecer el suelo agrícola del distrito.',
    category: 'Medio Ambiente y Reciclaje'
  },
  {
    id: 3,
    question: '¿Cuántos minutos antes del horario indicado se recomienda sacar la bolsa de basura a la acera en el Distrito de Olá?',
    options: ['15 minutos antes', '12 horas antes', '2 días antes', 'Después que pase el camión'],
    correctAnswer: 0,
    explanation: 'Sacar la basura 15 minutos antes evita que animales callejeros rompan las bolsas y previene malos olores en la vía pública.',
    category: 'Servicios Ciudadanos'
  },
  {
    id: 4,
    question: '¿Cómo se llama la hermosa cascada ubicada a pocos minutos del centro del pueblo de Olá, frecuentada por senderistas?',
    options: ['Chorro El Macho', 'Los Chorros de Olá', 'Las Lajas', 'Salto del Pilón'],
    correctAnswer: 1,
    explanation: 'Los Chorros de Olá son famosos por su caída de agua cristalina y su poza natural rodeada de vegetación autóctona de Coclé.',
    category: 'Cultura de Coclé'
  },
  {
    id: 5,
    question: '¿Qué herramienta ofrece el Sistema Comunitario para informar un bache o una bombilla rota a las autoridades?',
    options: ['Módulo de Nuevo Reporte con GPS y foto', 'Llamar a un número privado', 'Esperar a las elecciones', 'Comentar en redes anónimas'],
    correctAnswer: 0,
    explanation: 'El módulo de Nuevo Reporte permite enviar la fotografía, categoría y coordenadas exactas en tiempo real directamente al panel municipal.',
    category: 'Servicios Ciudadanos'
  }
];

export const initialReviews: ServiceReview[] = [
  {
    id: 'rev-1',
    serviceName: 'Recolección de Basura',
    userName: 'Doña Teresa Bethancourt',
    userSector: 'Olá Centro',
    rating: 5,
    comment: 'El camión pasa puntual los lunes y jueves. Muy buena iniciativa de poder ver la ubicación del camión en el mapa.',
    date: '14 de Mayo, 2026'
  },
  {
    id: 'rev-2',
    serviceName: 'Atención de Reportes',
    userName: 'Carlos Guardia',
    userSector: 'Los Picachos',
    rating: 4,
    comment: 'Reporté un árbol caído tras la lluvia y a la mañana siguiente la cuadrilla de la alcaldía ya lo estaba retirando.',
    date: '12 de Mayo, 2026'
  },
  {
    id: 'rev-3',
    serviceName: 'Portal y Chatbot Comunitario',
    userName: 'Prof. Anayansi Ortiz',
    userSector: 'El Copé',
    rating: 5,
    comment: 'Muy fácil de usar desde el teléfono. Excelente que tenga tamaño de letra grande para los adultos mayores.',
    date: '10 de Mayo, 2026'
  }
];
