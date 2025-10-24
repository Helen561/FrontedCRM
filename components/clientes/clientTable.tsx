'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Pencil, Eye, Trash2 } from 'lucide-react';
import { Client } from '@/types';

interface ClientTableProps {
    clients?: Client[];
    searchTerm?: string;
    onEdit: (client: Client) => void;
    onView: (client: Client) => void;
}

export default function ClientTable({ clients, searchTerm = '', onEdit, onView }: ClientTableProps) {
    const storeClients = useStore((state) => state.clients);
    const deleteClient = useStore((state) => state.deleteClient);

    const sourceClients = clients ?? storeClients;

    const filteredClients = sourceClients.filter((client) =>
        client.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.contacto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id: string) => {
        if (confirm('¿Estás seguro de eliminar este cliente?')) {
            deleteClient(id);
        }
    };

    const getMembershipColor = (membership: string) => {
        switch (membership) {
            case 'Básico':
                return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
            case 'Premium':
                return 'bg-purple-100 text-purple-700 hover:bg-purple-200';
            case 'Empresarial':
                return 'bg-orange-100 text-orange-700 hover:bg-orange-200';
            default:
                return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
        }
    };

    const getStatusColor = (status: string) => {
        return status === 'Activo'
            ? 'bg-green-100 text-green-700 hover:bg-green-200'
            : 'bg-red-100 text-red-700 hover:bg-red-200';
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <Table className="min-w-[800px]">
                <TableHeader>
                    <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold text-gray-700">EMPRESA</TableHead>
                        <TableHead className="font-semibold text-gray-700">CONTACTO</TableHead>
                        <TableHead className="font-semibold text-gray-700">MEMBRESÍA</TableHead>
                        <TableHead className="font-semibold text-gray-700">ESTADO</TableHead>
                        <TableHead className="font-semibold text-gray-700 text-center">ACCIONES</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredClients.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                                No se encontraron clientes
                            </TableCell>
                        </TableRow>
                    ) : (
                        filteredClients.map((client) => (
                            <TableRow key={client.id} className="hover:bg-gray-50 transition-colors">
                                <TableCell>
                                    <div>
                                        <p className="font-semibold text-gray-900">{client.empresa}</p>
                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                            <span>✉️</span> {client.email}
                                        </p>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div>
                                        <p className="font-medium text-gray-900">{client.contacto}</p>
                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                            <span>📞</span> {client.telefono}
                                        </p>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge className={getMembershipColor(client.membresia)}>
                                        {client.membresia}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge className={getStatusColor(client.estado)}>
                                        {client.estado}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center justify-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                            onClick={() => onEdit(client)}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 text-green-600 hover:bg-green-50 hover:text-green-700"
                                            onClick={() => onView(client)}
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 text-red-600 hover:bg-red-50 hover:text-red-700"
                                            onClick={() => handleDelete(client.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
        </Table>
        </div>
    </div>
    );
}