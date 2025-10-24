// components/clientes/ClientDetailModal.tsx
'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea'; 

// Importamos el modal de interacciones
import AddInteractionModal from './AddInteractionModal'; 

// Asegúrate de que los tipos Client, Interaction e InteractionType estén correctamente definidos en '@/types'
import { Client, Interaction, InteractionType } from '@/types'; 
import {
    Building2,
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    CreditCard,
    FileText,
    Plus,
    MessageSquare,
    PhoneCall,
    Video,
    AlertCircle,
    Save, 
    NotebookText,
    Loader2 
} from 'lucide-react';


interface ClientDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    client: Client | null;
}

export default function ClientDetailModal({ isOpen, onClose, client }: ClientDetailModalProps) {
    // ESTADO PARA EL MODAL DE INTERACCIONES
    const [isAddInteractionOpen, setIsAddInteractionOpen] = useState(false);
    
    // Estados para las notas y preferencias
    const [clientNotes, setClientNotes] = useState(client?.notas || ''); 
    const initialPrefs: string = (client as any)?.preferencias || '';
    const [clientPrefs, setClientPrefs] = useState<string>(initialPrefs); 
    const [isSaving, setIsSaving] = useState(false);

    const getClientInteractions = useStore((state) => state.getClientInteractions);
    // Asumimos que esta acción está en Zustand para guardar notas
    const updateClientNotesAndPrefs = useStore((state) => state.updateClientNotesAndPrefs); 

    if (!client) return null;

    const interactions = getClientInteractions(client.id);

    // --- LÓGICA DE ICONOS Y COLORES ---
    const getInteractionIcon = (tipo: InteractionType) => {
        switch (tipo) {
            case 'Llamada': return <PhoneCall className="w-4 h-4" />;
            case 'Email': return <Mail className="w-4 h-4" />;
            case 'Reunión': return <Video className="w-4 h-4" />;
            case 'Queja': return <AlertCircle className="w-4 h-4" />;
            case 'Consulta': return <MessageSquare className="w-4 h-4" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    const getInteractionColor = (tipo: InteractionType) => {
        switch (tipo) {
            case 'Llamada': return 'bg-blue-100 text-blue-700';
            case 'Email': return 'bg-purple-100 text-purple-700';
            case 'Reunión': return 'bg-green-100 text-green-700';
            case 'Queja': return 'bg-red-100 text-red-700';
            case 'Consulta': return 'bg-orange-100 text-orange-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };
    
    // Lógica para guardar las notas y preferencias
    const handleSaveNotes = async () => {
        if (!client) return;

        setIsSaving(true);
        // Simulación de guardar en Zustand/Backend
        await new Promise(resolve => setTimeout(resolve, 800)); 
        
        // Actualizar el store de Zustand
        updateClientNotesAndPrefs(client.id, { notas: clientNotes, preferencias: clientPrefs });
        
        setIsSaving(false);
    };


    return (
        <>
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                            <Building2 className="w-6 h-6 text-blue-600" />
                            {client.empresa}
                        </DialogTitle>
                        <p className={`text-sm ${client.estado === 'Activo' ? 'text-green-600' : 'text-red-600'}`}>
                            Estado: {client.estado}
                        </p>
                    </DialogHeader>

                    <Tabs defaultValue="info" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="info">Información</TabsTrigger>
                            <TabsTrigger value="interacciones">
                                Interacciones ({interactions.length})
                            </TabsTrigger>
                            <TabsTrigger value="notas">
                                Notas y Preferencias
                            </TabsTrigger>
                        </TabsList>

                        {/* ---------------- 1. PESTAÑA DE INFORMACIÓN ---------------- */}
                        <TabsContent value="info" className="space-y-4 mt-4">
                            {/* Información de Contacto */}
                            <Card className="p-6 bg-gradient-to-br from-blue-50 to-white">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <User className="w-5 h-5 text-blue-600" />
                                    Información de Contacto
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <User className="w-5 h-5 text-gray-400 mt-1" />
                                        <div>
                                            <p className="text-sm text-gray-600">Contacto</p>
                                            <p className="font-semibold text-gray-900">{client.contacto}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Mail className="w-5 h-5 text-gray-400 mt-1" />
                                        <div>
                                            <p className="text-sm text-gray-600">Email</p>
                                            <p className="font-semibold text-gray-900">{client.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Phone className="w-5 h-5 text-gray-400 mt-1" />
                                        <div>
                                            <p className="text-sm text-gray-600">Teléfono</p>
                                            <p className="font-semibold text-gray-900">{client.telefono}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                                        <div>
                                            <p className="text-sm text-gray-600">Ubicación</p>
                                            <p className="font-semibold text-gray-900">
                                                {client.direccion || 'No especificada'}
                                            </p>
                                            <p className="text-sm text-gray-600">{client.ciudad || ''}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Información de Membresía */}
                            <Card className="p-6 bg-gradient-to-br from-purple-50 to-white">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-purple-600" />
                                    Membresía
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-2">Plan Actual</p>
                                        <Badge className="text-base px-3 py-1 bg-purple-200 text-purple-800 hover:bg-purple-300">
                                            {client.membresia}
                                        </Badge>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                                        <div>
                                            <p className="text-sm text-gray-600">Fecha de Registro</p>
                                            <p className="font-semibold text-gray-900">
                                                {new Date(client.fechaRegistro).toLocaleDateString('es-SV')}
                                            </p>
                                        </div>
                                    </div>
                                    {client.fechaRenovacion && (
                                        <div className="flex items-start gap-3">
                                            <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                                            <div>
                                                <p className="text-sm text-gray-600">Próxima Renovación</p>
                                                <p className="font-semibold text-gray-900">
                                                    {new Date(client.fechaRenovacion).toLocaleDateString('es-SV')}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </TabsContent>

                        {/* ---------------- 2. PESTAÑA DE INTERACCIONES ---------------- */}
                        <TabsContent value="interacciones" className="space-y-4 mt-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-gray-900">Historial de Interacciones</h3>
                                <Button
                                    // AQUÍ SE ACTIVA EL MODAL
                                    onClick={() => setIsAddInteractionOpen(true)}
                                    className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    Nueva Interacción
                                </Button>
                            </div>

                            {interactions.length === 0 ? (
                                <Card className="p-8 text-center border-dashed border-2">
                                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500">No hay interacciones registradas</p>
                                    <p className="text-sm text-gray-400 mt-1">Agrega la primera interacción con este cliente</p>
                                </Card>
                            ) : (
                                <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2"> 
                                    {interactions.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()).map((interaction) => (
                                        <Card key={interaction.id} className="p-4 hover:shadow-lg transition-all border border-l-4 border-l-blue-400">
                                            <div className="flex items-start gap-3">
                                                <div className={`p-2 rounded-full ${getInteractionColor(interaction.tipo)}`}>
                                                    {getInteractionIcon(interaction.tipo)}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <Badge className={getInteractionColor(interaction.tipo)}>
                                                            {interaction.tipo}
                                                        </Badge>
                                                        <span className="text-sm text-gray-500">
                                                            {new Date(interaction.fecha).toLocaleDateString('es-SV', {
                                                                day: '2-digit',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-700 font-medium">{interaction.descripcion}</p>
                                                    <p className="text-xs text-gray-500 mt-2">Registrado por: {interaction.usuario}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </TabsContent>
                        
                        {/* ---------------- 3. PESTAÑA DE NOTAS Y PREFERENCIAS ---------------- */}
                        <TabsContent value="notas" className="space-y-6 mt-4">
                            <Card className="p-6 bg-yellow-50 border-l-4 border-yellow-500">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        <NotebookText className="w-5 h-5 text-yellow-600" />
                                        Notas Internas
                                    </h3>
                                    <Button onClick={handleSaveNotes} disabled={isSaving} className="bg-green-600 hover:bg-green-700">
                                        {isSaving ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Guardando...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-4 h-4 mr-2" />
                                                Guardar Notas
                                            </>
                                        )}
                                    </Button>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">Comentarios confidenciales del equipo sobre el cliente.</p>
                                <Textarea
                                    value={clientNotes}
                                    onChange={(e) => setClientNotes(e.target.value)}
                                    rows={6}
                                    placeholder="Agrega notas internas aquí..."
                                />
                            </Card>

                            <Card className="p-6 bg-red-50 border-l-4 border-red-500">
                                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-red-600" />
                                    Preferencias / Detalles del Servicio
                                </h3>
                                <p className="text-sm text-gray-600 mb-2">Detalles específicos del servicio o preferencias de comunicación del cliente.</p>
                                <Textarea
                                    value={clientPrefs}
                                    onChange={(e) => setClientPrefs(e.target.value)}
                                    rows={4}
                                    placeholder="Ej: Prefiere comunicación por Email. No llamar antes de las 10 AM..."
                                />
                            </Card>
                        </TabsContent>
                    </Tabs>

                    <DialogFooter className="pt-4 border-t">
                        <Button variant="outline" onClick={onClose}>
                            Cerrar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            
            {/* COMPONENTE DE REGISTRO DE INTERACCIÓN INTEGRADO */}
            <AddInteractionModal
                isOpen={isAddInteractionOpen}
                onClose={() => setIsAddInteractionOpen(false)}
                // Se asegura de pasar el ID del cliente actual
                clientId={client.id}
            />
        </>
    );
}