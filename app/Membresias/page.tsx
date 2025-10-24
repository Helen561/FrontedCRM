// app/Membresias/page.tsx
'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import MembershipCard from '@/components/membresias/membershipCard';
import MembershipFormModal from '@/components/membresias/MembershipFormModal'; // 👈 Nuevo Modal
import { Button } from '@/components/ui/button';
import { Plus, XCircle } from 'lucide-react';
import { Membership } from '@/types';

export default function MembresiasPage() {
    const allMemberships = useStore((state) => state.memberships);
    const deleteMembership = useStore((state) => state.deleteMembership); // Asumiendo que existe en el store
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMembership, setSelectedMembership] = useState<Membership | null>(null);

    const handleCreatePlan = () => {
        setSelectedMembership(null); // Null para modo "Crear"
        setIsModalOpen(true);
    };

    const handleEditPlan = (membership: Membership) => {
        setSelectedMembership(membership); // Plan para modo "Editar"
        setIsModalOpen(true);
    };

    const handleDeletePlan = (membership: Membership) => {
        if (confirm(`¿Estás seguro de que quieres eliminar el plan "${membership.nombre}"? Esta acción es irreversible.`)) {
            deleteMembership(membership.id);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedMembership(null);
    };

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Planes de Membresía</h2>
                    <p className="text-gray-600 mt-2">Planes y servicios disponibles para los clientes.</p>
                </div>
                <Button onClick={handleCreatePlan} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-5 w-5" />
                    Nuevo Plan
                </Button>
            </div>
            
            {/* Listado de Tarjetas de Membresía */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allMemberships.map((membership) => (
                    <MembershipCard
                        key={membership.id}
                        membership={membership}
                        onEdit={handleEditPlan} // Pasar el manejador de edición
                        onDelete={handleDeletePlan} // Pasar el manejador de eliminación
                    />
                ))}
            </div>

            {/* Modal de Creación/Edición */}
            <MembershipFormModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                membership={selectedMembership} // Pasa el plan seleccionado (o null si es nuevo)
            />
            
            {/* Mensaje de no planes */}
            {allMemberships.length === 0 && (
                <div className="text-center py-10 text-gray-500 border-dashed border-2 rounded-lg">
                    <p>No se han creado planes de membresía. Haz clic en "Nuevo Plan" para empezar.</p>
                </div>
            )}
        </div>
    );
}