// Shared type definitions for the CRM app
export type MembershipType = 'Básico' | 'Premium' | 'Empresarial' | 'Ninguna';
export type ClientStatus = 'Activo' | 'Inactivo' | 'Suspendido';
export type InteractionType = 'Llamada' | 'Email' | 'Reunión' | 'Queja' | 'Consulta';
export type MembershipColor = 'blue' | 'purple' | 'orange' | 'green';

export interface ClientTag {
    id: string;
    nombre: string;
    color: string;
}

export interface Interaction {
    id: string;
    clientId: string;
    tipo: InteractionType;
    descripcion: string;
    fecha: string;
    usuario: string;
    createdAt?: string;
}

export interface Client {
    id: string;
    empresa: string;
    contacto: string;
    email: string;
    telefono: string;
    direccion?: string;
    ciudad?: string;
    membresia: MembershipType;
    estado: ClientStatus;
    fechaRegistro: string;
    fechaRenovacion?: string;
    notas?: string;
    preferencias?: string;
    tags?: string[];
    ultimaInteraccion?: string;
}

export interface Membership {
    id: string;
    nombre: MembershipType;
    precio: number;
    caracteristicas: string[];
    clientesActivos: number;
    color: MembershipColor;
    duracion: string;
    beneficios: string[];
    descripcion?: string;
}

export interface DashboardStats {
    totalClientes: number;
    membresiasActivas: number;
    ingresosMensuales: number;
    tasaRetencion: number;
    clientesNuevos: number;
    proximasRenovaciones: number;
}

export interface ChartDataPoint {
    name: string;
    value: number;
    color?: string;
}

export interface ClientFilters {
    busqueda?: string;
    membresia?: MembershipType | 'Todos';
    estado?: ClientStatus | 'Todos';
    tags?: string[];
    fechaDesde?: string;
    fechaHasta?: string;
}

export interface ClientFormData {
    empresa: string;
    contacto: string;
    email: string;
    telefono: string;
    direccion?: string;
    ciudad?: string;
    membresia: MembershipType;
    estado: ClientStatus;
    notas?: string;
    preferencias?: string;
    tags?: string[];
}

export interface InteractionFormData {
    tipo: InteractionType;
    descripcion: string;
    fecha: string;
}

export interface Notification {
    id: string;
    tipo: 'info' | 'success' | 'warning' | 'error';
    titulo: string;
    mensaje: string;
    fecha: string;
    leida: boolean;
}