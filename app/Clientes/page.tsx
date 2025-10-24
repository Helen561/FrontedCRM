// app/Clientes/page.tsx

'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore'; 
import ClientTable from '@/components/clientes/clientTable';
import ClientModal from '@/components/clientes/clientModal';
import ClientDetailModal from '@/components/clientes/ClientDetailModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Client, ClientStatus } from '@/types';
import { Plus, Search } from 'lucide-react';

// Definición de tipos para el filtro
type FilterStatus = 'Todos' | ClientStatus;

export default function ClientesPage() {
    const allClients = useStore((state) => state.clients); // Obtener todos los clientes

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<FilterStatus>('Todos'); //Estado para el filtro
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');

    // Lógica de Filtrado y Búsqueda
    const filteredClients = allClients.filter(client => {
        // 1. Filtrar por Estado
        const statusMatch = filterStatus === 'Todos' || client.estado === filterStatus;
        
        // 2. Filtrar por Término de Búsqueda (Empresa o Contacto)
        const searchLower = searchTerm.toLowerCase();
        const searchMatch = client.empresa.toLowerCase().includes(searchLower) || 
                            client.contacto.toLowerCase().includes(searchLower) ||
                            client.email.toLowerCase().includes(searchLower);

        return statusMatch && searchMatch;
    });

    // --- Manejadores de Modales ---
    
    const handleAddClient = () => {
        setSelectedClient(null);
        setModalMode('add');
        setIsModalOpen(true);
    };

    const handleEditClient = (client: Client) => {
        setSelectedClient(client);
        setModalMode('edit');
        setIsModalOpen(true);
    };

    const handleViewClient = (client: Client) => {
        setSelectedClient(client);
        setIsDetailModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedClient(null);
    };

    const handleCloseDetailModal = () => {
        setIsDetailModalOpen(false);
        setSelectedClient(null);
    };

    // --- Renderizado ---

    return (
        <div className="p-8 space-y-6"> {/* Añadido padding general */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Clientes</h2>
                    <p className="text-gray-600 mt-2">Gestión de clientes y contactos</p>
                </div>
                <Button
                    onClick={handleAddClient}
                    className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Nuevo Cliente
                </Button>
            </div>

            {/* 👈 BARRA DE BÚSQUEDA Y FILTRO */}
            <div className="flex gap-4">
                {/* Búsqueda */}
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                        type="text"
                        placeholder="Buscar clientes por empresa, contacto o email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-full"
                    />
                </div>
                
                {/* Filtro de Estado */}
                <Select
                    value={filterStatus}
                    onValueChange={(value: FilterStatus) => setFilterStatus(value)}
                >
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filtrar por Estado" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Todos">Todos los Estados</SelectItem>
                        <SelectItem value="Activo">Activo</SelectItem>
                        <SelectItem value="Inactivo">Inactivo</SelectItem>
                        <SelectItem value="Suspendido">Suspendido</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* TABLA DE CLIENTES: Ahora recibe la lista ya filtrada */}
            <ClientTable
                clients={filteredClients} // Lista filtrada
                onEdit={handleEditClient}
                onView={handleViewClient}
            />
            
            {/* Mensaje de no resultados */}
            {filteredClients.length === 0 && (
                <div className="text-center py-10 text-gray-500 border-dashed border-2 rounded-lg">
                    <p>No se encontraron clientes que coincidan con los filtros aplicados.</p>
                </div>
            )}

            <ClientModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                client={selectedClient}
                mode={modalMode}
            />

            {selectedClient && (
                <ClientDetailModal
                    isOpen={isDetailModalOpen}
                    onClose={handleCloseDetailModal}
                    client={selectedClient}
                />
            )}
        </div>
    );
}