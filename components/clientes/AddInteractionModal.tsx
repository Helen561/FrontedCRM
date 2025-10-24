// components/clientes/AddInteractionModal.tsx
'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { InteractionType } from '@/types';
import { PhoneCall, Mail, Users, AlertCircle, MessageSquare, Loader2, Save } from 'lucide-react';

interface AddInteractionModalProps {
    isOpen: boolean;
    onClose: () => void;
    clientId: string;
}

// Opciones de tipo de interacción con iconos para la UX mejorada
const interactionTypes: { value: InteractionType, label: string, icon: React.ReactNode }[] = [
    { value: 'Llamada', label: 'Llamada', icon: <PhoneCall className="w-4 h-4 text-blue-600 mr-2" /> },
    { value: 'Email', label: 'Email', icon: <Mail className="w-4 h-4 text-purple-600 mr-2" /> },
    { value: 'Reunión', label: 'Reunión', icon: <Users className="w-4 h-4 text-green-600 mr-2" /> },
    { value: 'Queja', label: 'Queja', icon: <AlertCircle className="w-4 h-4 text-red-600 mr-2" /> },
    { value: 'Consulta', label: 'Consulta', icon: <MessageSquare className="w-4 h-4 text-orange-600 mr-2" /> },
];


export default function AddInteractionModal({ isOpen, onClose, clientId }: AddInteractionModalProps) {
    const addInteraction = useStore((state) => state.addInteraction);
    const client = useStore((state) => state.clients.find(c => c.id === clientId));
    const [isSaving, setIsSaving] = useState(false); // Estado para el loading

    const [formData, setFormData] = useState({
        tipo: 'Llamada' as InteractionType,
        descripcion: '',
        // Obtiene la fecha actual en formato YYYY-MM-DD
        fecha: new Date().toISOString().split('T')[0] 
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        
        // Simulación de guardado asíncrono
        await new Promise(resolve => setTimeout(resolve, 800));

        addInteraction({
            // Generador simple de ID
            id: Date.now().toString() + Math.random().toString(36).substring(2, 9), 
            clientId: clientId,
            tipo: formData.tipo,
            descripcion: formData.descripcion,
            fecha: formData.fecha,
            usuario: 'Usuario Demo' // Dato quemado, idealmente vendría del contexto de autenticación
        });
        
        // Resetear formulario para la próxima interacción
        setFormData({
            tipo: 'Llamada',
            descripcion: '',
            fecha: new Date().toISOString().split('T')[0]
        });

        setIsSaving(false);
        onClose();
    };

    const handleSelectChange = (value: string) => {
        setFormData({ ...formData, tipo: value as InteractionType });
    };


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center text-xl font-bold">
                        <MessageSquare className="mr-2 h-5 w-5 text-blue-600" />
                        Registrar Nueva Interacción
                    </DialogTitle>
                    {client && (
                        <p className="text-sm text-gray-500">
                            Para: **{client.empresa}** ({client.contacto})
                        </p>
                    )}
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Tipo de Interacción */}
                    <div className="grid gap-2">
                        <Label htmlFor="tipo">Tipo de Interacción *</Label>
                        <Select onValueChange={handleSelectChange} value={formData.tipo} required>
                            <SelectTrigger id="tipo" className="capitalize">
                                <SelectValue placeholder="Selecciona el tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {interactionTypes.map((item) => (
                                    <SelectItem key={item.value} value={item.value} className="capitalize">
                                        <div className="flex items-center">
                                            {item.icon}
                                            {item.label}
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Fecha */}
                    <div className="grid gap-2">
                        <Label htmlFor="fecha">Fecha *</Label>
                        <Input
                            id="fecha"
                            type="date"
                            value={formData.fecha}
                            onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                            required
                        />
                    </div>

                    {/* Descripción */}
                    <div className="grid gap-2">
                        <Label htmlFor="descripcion">Descripción *</Label>
                        <Textarea
                            id="descripcion"
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                            placeholder="Describe la interacción con el cliente..."
                            required
                            rows={4}
                        />
                    </div>

                    <DialogFooter className="pt-4 gap-2">
                        <Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
                            Cancelar
                        </Button>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSaving}>
                            {isSaving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Guardando...
                                </>
                            ) : (
                                <>
                                    <Save className="mr-2 h-4 w-4" />
                                    Guardar Interacción
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}