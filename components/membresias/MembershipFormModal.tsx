// components/membresias/MembershipFormModal.tsx
'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Package, Loader2, Save, XCircle } from 'lucide-react';
import { Membership, MembershipColor, MembershipType } from '@/types';

interface MembershipFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    membership: Membership | null; // Null para añadir, Membership para editar
}

// Opciones de colores para el plan (debe coincidir con MembershipColor en types)
const colorOptions: { value: MembershipColor, label: string }[] = [
    { value: 'blue', label: 'Azul (Principal)' },
    { value: 'purple', label: 'Púrpura' },
    { value: 'orange', label: 'Naranja' },
    { value: 'green', label: 'Verde' },
];

export default function MembershipFormModal({ isOpen, onClose, membership }: MembershipFormModalProps) {
    const isEditing = !!membership;
    // Usamos 'addMembership' o 'updateMembership' del store 
    const addMembership = useStore((state) => state.addMembership);
    const updateMembership = useStore((state) => state.updateMembership);
    const allMembershipTypes = useStore((state) => state.allMembershipTypes); 

    const [formData, setFormData] = useState({
        nombre: 'Básico' as MembershipType,
        precio: 0,
        duracion: '1 Año', // Usando 'duracion' como string (Ciclo de Facturación)
        caracteristicas: '', // Juntamos las características en un solo textarea (como en tu captura)
        descripcion: '', // Para las restricciones
        color: 'blue' as MembershipColor,
        automatizarRenovacion: true, // Checkbox de la captura
    });
    const [isSaving, setIsSaving] = useState(false);

    // Rellenar formulario si estamos en modo edición
    useEffect(() => {
        if (isEditing && membership) {
            setFormData({
                nombre: membership.nombre,
                precio: membership.precio,
                duracion: membership.duracion,
                caracteristicas: membership.caracteristicas.join('\n'), // Convertir array a string con saltos de línea
                descripcion: membership.descripcion || '', // Usamos descripcion para las restricciones
                color: membership.color,
                // Asumimos que la renovación automática es true por defecto o se gestiona fuera de esta interfaz
                automatizarRenovacion: true, 
            });
        } else {
            // Resetear para añadir
            setFormData({
                nombre: 'Básico' as MembershipType,
                precio: 0,
                duracion: '1 Año',
                caracteristicas: '',
                descripcion: '',
                color: 'blue' as MembershipColor,
                automatizarRenovacion: true,
            });
        }
    }, [isEditing, membership]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id: string, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        
        await new Promise(resolve => setTimeout(resolve, 800));

        // Preparar la Membresía
        const newOrUpdatedMembership: Membership = {
            // Propiedades básicas
            id: isEditing ? membership!.id : Date.now().toString(),
            nombre: formData.nombre,
            precio: formData.precio,
            color: formData.color,
            duracion: formData.duracion,
            descripcion: formData.descripcion, 
            
            // Características (convertir string de Textarea a array de string[])
            caracteristicas: formData.caracteristicas.split('\n').map(c => c.trim()).filter(c => c.length > 0), 

            // Dejar estos valores fijos o gestionar la lógica de contador en el store
            clientesActivos: isEditing ? membership!.clientesActivos : 0,
            beneficios: [], // Podrías usar 'caracteristicas' o 'descripcion' como beneficios
        };

        if (isEditing) {
            updateMembership(newOrUpdatedMembership);
        } else {
            addMembership(newOrUpdatedMembership);
        }

        setIsSaving(false);
        onClose();
    };


    const title = isEditing ? 'Editar Plan de Membresía' : 'Crear Nuevo Plan';

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Package className="w-6 h-6 text-blue-600" />
                        {title}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-6 py-4">
                    {/* Fila 1: Nombre del Plan y Precio */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Nombre del Plan (Usando Select según tu type index) */}
                        <div className="grid gap-2">
                            <Label htmlFor="nombre">Nombre del Plan *</Label>
                            <Select 
                                value={formData.nombre} 
                                onValueChange={(value) => handleSelectChange('nombre', value as MembershipType)}
                            >
                                <SelectTrigger id="nombre">
                                    <SelectValue placeholder="Selecciona un nombre" />
                                </SelectTrigger>
                                <SelectContent>
                                    {/* Asumiendo que puedes tener planes predefinidos basados en MembershipType */}
                                    {['Básico', 'Premium', 'Empresarial'].map(type => (
                                        <SelectItem key={type} value={type}>
                                            {type}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        
                        {/* Precio */}
                        <div className="grid gap-2">
                            <Label htmlFor="precio">Precio * (€ o $)</Label>
                            <Input
                                id="precio"
                                type="number"
                                value={formData.precio}
                                onChange={handleChange}
                                placeholder="Ej: 29.99"
                                required
                            />
                        </div>
                    </div>

                    {/* Fila 2: Ciclo de Facturación y Color */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Ciclo de Facturación (Usando duracion - string) */}
                        <div className="grid gap-2">
                            <Label htmlFor="duracion">Ciclo de Facturación *</Label>
                            <Select 
                                value={formData.duracion} 
                                onValueChange={(value) => handleSelectChange('duracion', value)}
                            >
                                <SelectTrigger id="duracion">
                                    <SelectValue placeholder="Selecciona un ciclo" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Mensual">Mensual</SelectItem>
                                    <SelectItem value="3 Meses">3 Meses</SelectItem>
                                    <SelectItem value="1 Año">1 Año</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        {/* Color (Para la tarjeta) */}
                        <div className="grid gap-2">
                            <Label htmlFor="color">Color de Tarjeta</Label>
                            <Select 
                                value={formData.color} 
                                onValueChange={(value) => handleSelectChange('color', value as MembershipColor)}
                            >
                                <SelectTrigger id="color">
                                    <SelectValue placeholder="Selecciona un color" />
                                </SelectTrigger>
                                <SelectContent>
                                    {colorOptions.map(option => (
                                        <SelectItem key={option.value} value={option.value}>
                                            <div className={`flex items-center gap-2 capitalize`}>
                                                <span className={`w-3 h-3 rounded-full bg-${option.value}-600`}></span>
                                                {option.label}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>


                    {/* Fila 3: Beneficios (Textarea - similar a tu captura) */}
                    <div className="grid gap-2">
                        <Label htmlFor="caracteristicas">Beneficios *</Label>
                        <Textarea
                            id="caracteristicas"
                            value={formData.caracteristicas}
                            onChange={handleChange}
                            placeholder="Escribe cada beneficio en una línea separada. Ej: Acceso a instalaciones básicas"
                            rows={4}
                            required
                        />
                    </div>
                    
                    {/* Fila 4: Restricciones (Textarea - similar a tu captura) */}
                    <div className="grid gap-2">
                        <Label htmlFor="descripcion">Restricciones</Label>
                        <Textarea
                            id="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            placeholder="Especifica limitaciones o condiciones especiales. Ej: No incluye clases grupales"
                            rows={3}
                        />
                    </div>
                    
                    {/* Fila 5: Checkbox de Renovación Automática */}
                    <div className="flex items-start space-x-2 p-3 border rounded-md bg-gray-50">
                        <Checkbox 
                            id="automatizarRenovacion" 
                            checked={formData.automatizarRenovacion}
                            onCheckedChange={(checked) => handleSelectChange('automatizarRenovacion', checked)}
                            className="mt-1 border-blue-600 data-[state=checked]:bg-blue-600"
                        />
                        <div className="grid gap-1.5 leading-none">
                            <Label htmlFor="automatizarRenovacion" className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Renovación Automática
                            </Label>
                            <p className="text-sm text-gray-500">
                                El plan se renovará automáticamente al finalizar el periodo de facturación.
                            </p>
                        </div>
                    </div>

                </form>

                <DialogFooter className="mt-4 gap-2">
                    <Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" onClick={handleSubmit} disabled={isSaving}>
                        {isSaving ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Guardando...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                {isEditing ? 'Guardar Cambios' : 'Crear Plan'}
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}