export type UserRole = 'citizen' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  cedula?: string;
  sector?: string;
  avatar?: string;
}

export type NewsCategory = 'Obras' | 'Cultura' | 'Salud' | 'Servicios' | 'Ambiente' | 'Deportes';
export type PublicationStatus = 'published' | 'draft' | 'inactive';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: NewsCategory;
  author: string;
  date: string;
  image: string;
  status: PublicationStatus;
  isFeatured?: boolean;
  views: number;
  likes: number;
  tags?: string[];
}

export interface CommunityMeeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  quorum: number;
  attendees: string[]; // List of user IDs or names who confirmed
  status: 'programada' | 'en_curso' | 'finalizada' | 'cancelada';
  category: 'Asamblea General' | 'Seguridad' | 'Salud y Ambiente' | 'Juventud y Deporte' | 'Presupuesto Participativo';
  isHighlighted?: boolean;
  proposedBy?: string;
}

export interface WasteRoute {
  id: string;
  sectorName: string;
  days: string[];
  schedule: string;
  wasteType: string;
  truckId: string;
  driverName: string;
  status: 'Activa' | 'Pendiente' | 'Completada';
}

export interface WasteCollectionStatus {
  nextDate: string;
  timeWindow: string;
  wasteType: string;
  sector: string;
  routeId: string;
  truckStatus: 'EN RUTA' | 'EN BASE' | 'EN ESPERA' | 'MANTENIMIENTO';
  truckLocation: {
    lat: number;
    lng: number;
    street: string;
  };
  lastUpdate: string;
  routes: WasteRoute[];
}

export interface ServiceNotice {
  id: string;
  title: string;
  description: string;
  serviceType: 'agua' | 'basura' | 'alumbrado' | 'transporte' | 'tramites';
  severity: 'baja' | 'media' | 'alta' | 'urgente';
  date: string;
  time?: string;
  affectedSector: string;
  status: 'activo' | 'resuelto' | 'programado';
  contactPhone?: string;
}

export type ReportCategory = 'Basura' | 'Calles' | 'Alumbrado' | 'Agua' | 'Parques' | 'Seguridad';
export type ReportStatus = 'pendiente' | 'en_proceso' | 'resuelto';

export interface ReportNote {
  id: string;
  date: string;
  author: string;
  comment: string;
  statusChange?: ReportStatus;
}

export interface CitizenReport {
  id: string;
  code: string; // e.g. REP-2026-001
  type: string;
  category: ReportCategory;
  description: string;
  photoUrl: string;
  location: string;
  coords: {
    lat: number;
    lng: number;
  };
  status: ReportStatus;
  createdAt: string;
  citizenName: string;
  citizenEmail: string;
  citizenPhone: string;
  notes: ReportNote[];
}

export interface MunicipalProcedure {
  id: string;
  title: string;
  description: string;
  category: 'Certificaciones' | 'Permisos' | 'Instalaciones' | 'Servicios Especiales';
  fee: number; // in USD (PAB)
  requirements: string[];
  deliveryDays: number;
  onlineAvailable: boolean;
  iconName: string;
}

export interface CartItem {
  procedure: MunicipalProcedure;
  quantity: number;
  notes?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  time: string;
  type: 'alerta' | 'noticia' | 'reunion' | 'reporte' | 'servicio';
  read: boolean;
  targetSector?: string;
}

export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'Historia y Geografía de Olá' | 'Medio Ambiente y Reciclaje' | 'Cultura de Coclé' | 'Servicios Ciudadanos';
}

export interface ServiceReview {
  id: string;
  serviceName: string;
  userName: string;
  userSector: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
}
