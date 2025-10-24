import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Formatear fecha a formato legible
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-SV', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Formatear fecha a formato corto
export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-SV', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

// Calcular días hasta una fecha
export function daysUntil(dateString: string): number {
  const targetDate = new Date(dateString);
  const today = new Date();
  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

// Formatear moneda
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-SV', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// Generar ID único
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Validar email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Truncar texto
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Obtener iniciales
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

// Obtener color según membresía
export function getMembershipColor(membership: string): string {
  const colors: Record<string, string> = {
    'Básico': 'bg-blue-100 text-blue-800 border-blue-200',
    'Premium': 'bg-purple-100 text-purple-800 border-purple-200',
    'Empresarial': 'bg-orange-100 text-orange-800 border-orange-200'
  };
  return colors[membership] || 'bg-gray-100 text-gray-800 border-gray-200';
}

// Obtener color según estado
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'Activo': 'bg-green-100 text-green-800',
    'Inactivo': 'bg-gray-100 text-gray-800',
    'Suspendido': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// Obtener icono de interacción
export function getInteractionIcon(type: string): string {
  const icons: Record<string, string> = {
    'Llamada': '📞',
    'Email': '📧',
    'Reunión': '👥',
    'Queja': '⚠️',
    'Consulta': '💬'
  };
  return icons[type] || '📝';
}