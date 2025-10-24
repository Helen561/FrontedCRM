// components/membresias/membershipCard.tsx

'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Edit, Trash2 } from 'lucide-react';
import { Membership, MembershipColor } from '@/types'; // Importamos MembershipColor

interface MembershipCardProps {
    membership: Membership;
    onEdit: (membership: Membership) => void; // Función para abrir el modal de edición
    onDelete: (membership: Membership) => void; // Función para la acción de eliminar
}

// Mapeo de colores basado en MembershipColor de tu type index
const colorClasses: Record<MembershipColor, string> = {
    blue: 'border-t-blue-600 bg-gradient-to-br from-blue-50 to-white',
    purple: 'border-t-purple-600 bg-gradient-to-br from-purple-50 to-white',
    orange: 'border-t-orange-600 bg-gradient-to-br from-orange-50 to-white',
    green: 'border-t-green-600 bg-gradient-to-br from-green-50 to-white',
};

const badgeClasses: Record<MembershipColor, string> = {
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    orange: 'bg-orange-100 text-orange-700',
    green: 'bg-green-100 text-green-700',
};

const buttonClasses: Record<MembershipColor, string> = {
    blue: 'bg-blue-600 hover:bg-blue-700',
    purple: 'bg-purple-600 hover:bg-purple-700',
    orange: 'bg-orange-600 hover:bg-orange-700',
    green: 'bg-green-600 hover:bg-green-700',
};

export default function MembershipCard({ membership, onEdit, onDelete }: MembershipCardProps) {
    // Obtenemos las clases de color de forma segura
    const colorKey = membership.color as MembershipColor;
    const colorClass = colorClasses[colorKey];
    const badgeClass = badgeClasses[colorKey];
    const buttonClass = buttonClasses[colorKey];

    return (
        <Card className={`border-t-4 ${colorClass} p-6 hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <div className="space-y-6">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900">{membership.nombre}</h3>
                    <div className="mt-4">
                        {/* ✅ Usando 'precio' de tu types/index.ts */}
                        <span className="text-4xl font-bold text-gray-900">${membership.precio}</span>
                        {/* ✅ Usando 'duracion' de tu types/index.ts */}
                        <span className="text-gray-600 ml-2">/ {membership.duracion}</span>
                    </div>
                </div>

                {/* Lista de Características */}
                <div className="space-y-3">
                    {membership.caracteristicas.map((caracteristica, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="bg-green-100 rounded-full p-1 mt-0.5">
                                <Check className="w-4 h-4 text-green-600" />
                            </div>
                            <span className="text-gray-700">{caracteristica}</span>
                        </div>
                    ))}
                </div>

                {/* Pie de la tarjeta: Clientes activos y Botones de Acción */}
                <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-gray-600">Clientes activos</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${badgeClass}`}>
                            {membership.clientesActivos}
                        </span>
                    </div>

                    {/* Botones de Editar y Eliminar */}
                    <div className="flex gap-2">
                        <Button
                            onClick={() => onEdit(membership)}
                            className={`flex-grow ${buttonClass} text-white flex items-center justify-center`}
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Editar Plan
                        </Button>
                        <Button
                            onClick={() => onDelete(membership)}
                            variant="destructive"
                            className="w-10 p-0"
                            title="Eliminar Plan"
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    );
}