// components/clientes/clientModal.tsx
'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Client, MembershipType, ClientStatus } from '@/types';
import { clientSchema, ClientFormData } from '@/lib/validations';
import { generateId } from '@/lib/utils';
import { useCustomToast } from '@/hooks/use-toast-custom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { X, Loader2 } from 'lucide-react';

interface ClientModalProps {
    isOpen: boolean;
    onClose: () => void;
    client?: Client | null;
    mode?: 'add' | 'edit' | 'view';
}

export default function ClientModal({ isOpen, onClose, client, mode = 'add' }: ClientModalProps) {
    const { addClient, updateClient } = useStore();
    const { showSuccess, showError } = useCustomToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [formData, setFormData] = useState<ClientFormData>({
        empresa: '',
        contacto: '',
        email: '',
        telefono: '',
        direccion: '',
        ciudad: '',
        membresia: 'Básico',
        estado: 'Activo',
        notas: '',
        preferencias: '',
    });

    // Cargar datos del cliente si estamos editando
    useEffect(() => {
        if (client) {
                setFormData({
                empresa: client.empresa,
                contacto: client.contacto,
                email: client.email,
                telefono: client.telefono,
                direccion: client.direccion || '',
                ciudad: client.ciudad || '',
                    membresia: (client.membresia === 'Ninguna' ? 'Básico' : client.membresia) as ClientFormData['membresia'],
                estado: client.estado,
                notas: client.notas || '',
                preferencias: client.preferencias || '',
            });
        } else {
            // Reset form si no hay cliente
            setFormData({
                empresa: '',
                contacto: '',
                email: '',
                telefono: '',
                direccion: '',
                ciudad: '',
                membresia: 'Básico',
                estado: 'Activo',
                notas: '',
                preferencias: '',
            });
        }
        setErrors({});
    }, [client, isOpen]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Limpiar error del campo cuando el usuario empieza a escribir
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            // Validar con Zod
            const validatedData = clientSchema.parse(formData);

            if (client) {
                // Actualizar cliente existente
                updateClient(client.id, validatedData);
                showSuccess('Cliente actualizado', 'Los cambios se guardaron correctamente');
            } else {
                // Crear nuevo cliente
                const newClient: Client = {
                    ...validatedData,
                    id: generateId(),
                    fechaRegistro: new Date().toISOString().split('T')[0],
                    fechaRenovacion: calculateRenewalDate(),
                    tags: [],
                };
                addClient(newClient);
                showSuccess('Cliente creado', 'El nuevo cliente se agregó correctamente');
            }

            onClose();
        } catch (error: any) {
            if (error.errors) {
                // Errores de validación de Zod
                const newErrors: Record<string, string> = {};
                error.errors.forEach((err: any) => {
                    newErrors[err.path[0]] = err.message;
                });
                setErrors(newErrors);
                showError('Error de validación', 'Por favor revisa los campos marcados');
            } else {
                showError('Error', 'Ocurrió un error al guardar el cliente');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const calculateRenewalDate = () => {
        const today = new Date();
        const nextYear = new Date(today.setFullYear(today.getFullYear() + 1));
        return nextYear.toISOString().split('T')[0];
    };

    const isViewMode = mode === 'view';

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {client ? '✏️ Editar Cliente' : '➕ Nuevo Cliente'}
                    </h2>
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Empresa */}
                    <div>
                        <Label htmlFor="empresa">
                            Empresa <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="empresa"
                            name="empresa"
                            value={formData.empresa}
                            onChange={handleChange}
                            placeholder="Ej: Tech Solutions SA"
                            className={errors.empresa ? 'border-red-500' : ''}
                            disabled={isSubmitting || isViewMode}
                        />
                        {errors.empresa && (
                            <p className="text-red-500 text-sm mt-1">{errors.empresa}</p>
                        )}
                    </div>

                    {/* Contacto y Teléfono */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="contacto">
                                Contacto <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="contacto"
                                name="contacto"
                                value={formData.contacto}
                                onChange={handleChange}
                                placeholder="Ej: María González"
                                className={errors.contacto ? 'border-red-500' : ''}
                                disabled={isSubmitting || isViewMode}
                            />
                            {errors.contacto && (
                                <p className="text-red-500 text-sm mt-1">{errors.contacto}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="telefono">
                                Teléfono <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="telefono"
                                name="telefono"
                                value={formData.telefono}
                                onChange={handleChange}
                                placeholder="Ej: 7123-4567"
                                className={errors.telefono ? 'border-red-500' : ''}
                                disabled={isSubmitting || isViewMode}
                            />
                            {errors.telefono && (
                                <p className="text-red-500 text-sm mt-1">{errors.telefono}</p>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <Label htmlFor="email">
                            Email <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Ej: contacto@empresa.com"
                            className={errors.email ? 'border-red-500' : ''}
                            disabled={isSubmitting || isViewMode}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Ciudad y Dirección */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="ciudad">Ciudad</Label>
                            <Input
                                id="ciudad"
                                name="ciudad"
                                value={formData.ciudad}
                                onChange={handleChange}
                                placeholder="Ej: San Salvador"
                                disabled={isSubmitting || isViewMode}
                            />
                        </div>

                        <div>
                            <Label htmlFor="direccion">Dirección</Label>
                            <Input
                                id="direccion"
                                name="direccion"
                                value={formData.direccion}
                                onChange={handleChange}
                                placeholder="Ej: Col. Escalón"
                                disabled={isSubmitting || isViewMode}
                            />
                        </div>
                    </div>

                    {/* Membresía y Estado */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="membresia">
                                Membresía <span className="text-red-500">*</span>
                            </Label>
                            <Select
                                value={formData.membresia}
                                onValueChange={(value) => handleSelectChange('membresia', value)}
                                disabled={isSubmitting || isViewMode}
                            >
                                <SelectTrigger className={errors.membresia ? 'border-red-500' : ''}>
                                    <SelectValue placeholder="Selecciona membresía" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Básico">Básico</SelectItem>
                                    <SelectItem value="Premium">Premium</SelectItem>
                                    <SelectItem value="Empresarial">Empresarial</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.membresia && (
                                <p className="text-red-500 text-sm mt-1">{errors.membresia}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="estado">
                                Estado <span className="text-red-500">*</span>
                            </Label>
                            <Select
                                value={formData.estado}
                                onValueChange={(value) => handleSelectChange('estado', value)}
                                disabled={isSubmitting || isViewMode}
                            >
                                <SelectTrigger className={errors.estado ? 'border-red-500' : ''}>
                                    <SelectValue placeholder="Selecciona estado" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Activo">Activo</SelectItem>
                                    <SelectItem value="Inactivo">Inactivo</SelectItem>
                                    <SelectItem value="Suspendido">Suspendido</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.estado && (
                                <p className="text-red-500 text-sm mt-1">{errors.estado}</p>
                            )}
                        </div>
                    </div>

                    {/* Notas */}
                    <div>
                        <Label htmlFor="notas">Notas</Label>
                        <Textarea
                            id="notas"
                            name="notas"
                            value={formData.notas}
                            onChange={handleChange}
                            placeholder="Notas internas sobre el cliente..."
                            rows={3}
                            className={errors.notas ? 'border-red-500' : ''}
                            disabled={isSubmitting || isViewMode}
                        />
                        {errors.notas && (
                            <p className="text-red-500 text-sm mt-1">{errors.notas}</p>
                        )}
                    </div>

                    {/* Botones */}
                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Guardando...
                                </>
                            ) : (
                                'Guardar Cambios'
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}