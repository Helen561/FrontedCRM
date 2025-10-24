// lib/validations.ts
import { z } from 'zod';

// Schema para validar cliente
export const clientSchema = z.object({
    empresa: z.string()
        .min(2, 'El nombre de la empresa debe tener al menos 2 caracteres')
        .max(100, 'El nombre de la empresa es muy largo'),

    contacto: z.string()
        .min(2, 'El nombre del contacto debe tener al menos 2 caracteres')
        .max(100, 'El nombre del contacto es muy largo'),

    email: z.string()
        .email('Email inválido')
        .toLowerCase(),

    telefono: z.string()
        .min(8, 'El teléfono debe tener al menos 8 dígitos')
        .max(15, 'El teléfono es muy largo')
        .regex(/^[0-9-]+$/, 'El teléfono solo puede contener números y guiones'),

    direccion: z.string().optional(),

    ciudad: z.string().optional(),

    membresia: z.enum(['Básico', 'Premium', 'Empresarial'] as const, {
        error: 'Selecciona una membresía válida'
    }),

    // Alineado con `ClientStatus` (incluye 'Suspendido')
    estado: z.enum(['Activo', 'Inactivo', 'Suspendido'] as const, {
        error: 'Selecciona un estado válido'
    }),

    notas: z.string().max(500, 'Las notas son muy largas').optional(),

    preferencias: z.string().max(500, 'Las preferencias son muy largas').optional(),

    tags: z.array(z.string()).optional(),
});

// Schema para validar interacción
export const interactionSchema = z.object({
    tipo: z.enum(['Llamada', 'Email', 'Reunión', 'Queja', 'Consulta'] as const, {
        error: 'Selecciona un tipo de interacción válido'
    }),

    descripcion: z.string()
        .min(5, 'La descripción debe tener al menos 5 caracteres')
        .max(500, 'La descripción es muy larga'),

    fecha: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (formato: YYYY-MM-DD)'),
});

// Tipos inferidos de los schemas
export type ClientFormData = z.infer<typeof clientSchema>;
export type InteractionFormData = z.infer<typeof interactionSchema>;