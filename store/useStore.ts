import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Client, Membership, DashboardStats, Interaction, ClientTag, MembershipType } from '@/types';

// Función auxiliar para generar IDs únicos (Mejor Práctica)
const generateId = (): string => Date.now().toString() + Math.random().toString(36).substring(2, 9);

interface Store {
    // Estado
    clients: Client[];
    memberships: Membership[];
    stats: DashboardStats;
    interactions: Interaction[];
    tags: ClientTag[];

    // Acciones de Clientes
    addClient: (client: Client) => void;
    updateClient: (id: string, client: Partial<Client>) => void;
    deleteClient: (id: string) => void;
    updateClientNotesAndPrefs: (id: string, payload: Partial<Client>) => void;

    // Acciones de Membresías (con lógica de dependencia)
    addMembership: (membership: Membership) => void;
    updateMembership: (membership: Membership) => void;
    deleteMembership: (id: string) => void;

    // Tipos de membresía disponibles
    allMembershipTypes: MembershipType[];

    // Acciones de Interacciones
    addInteraction: (interaction: Interaction) => void;
    getClientInteractions: (clientId: string) => Interaction[];
    deleteInteraction: (id: string) => void;

    // Acciones de Tags
    addTag: (tag: ClientTag) => void;
    deleteTag: (id: string) => void;

    // Utilidades
    updateStats: () => void;
    searchClients: (query: string) => Client[];
    filterClientsByMembership: (membership: string) => Client[];
}

// Datos iniciales
const initialMemberships: Membership[] = [
    {
        id: '1',
        nombre: 'Básico',
        precio: 150,
        caracteristicas: ['Acceso a eventos', 'Networking'],
        clientesActivos: 45,
        color: 'blue',
        duracion: '1 año',
        beneficios: ['Acceso a eventos mensuales', 'Directorio de miembros', 'Newsletter']
    },
    {
        id: '2',
        nombre: 'Premium',
        precio: 350,
        caracteristicas: ['Todo lo básico + Capacitaciones', 'Descuentos'],
        clientesActivos: 28,
        color: 'purple',
        duracion: '1 año',
        beneficios: ['Todo lo del plan Básico', 'Capacitaciones trimestrales', '20% descuento en eventos', 'Soporte prioritario']
    },
    {
        id: '3',
        nombre: 'Empresarial',
        precio: 800,
        caracteristicas: ['Todo lo premium + Consultoría', 'Publicidad'],
        clientesActivos: 12,
        color: 'orange',
        duracion: '1 año',
        beneficios: ['Todo lo del plan Premium', 'Consultoría personalizada', 'Publicidad en plataforma', 'Networking exclusivo']
    }
];

const initialClients: Client[] = [
    {
        id: '1',
        empresa: 'Tech Solutions SA',
        contacto: 'María González',
        email: 'maria@techsol.com',
        telefono: '7123-4567',
        direccion: 'Col. Escalón, San Salvador',
        ciudad: 'San Salvador',
        membresia: 'Premium',
        estado: 'Activo',
        fechaRegistro: '2024-01-15',
        fechaRenovacion: '2025-01-15',
        notas: 'Cliente VIP, interesado en capacitaciones',
        tags: []
    },
    {
        id: '2',
        empresa: 'Innovate Corp',
        contacto: 'Carlos Ramírez',
        email: 'carlos@innovate.com',
        telefono: '7234-5678',
        direccion: 'Santa Tecla, La Libertad',
        ciudad: 'Santa Tecla',
        membresia: 'Básico',
        estado: 'Activo',
        fechaRegistro: '2024-03-20',
        fechaRenovacion: '2025-03-20',
        tags: []
    },
    {
        id: '3',
        empresa: 'Digital Hub SV',
        contacto: 'Ana Martínez',
        email: 'ana@digitalhub.com',
        telefono: '7345-6789',
        direccion: 'Antiguo Cuscatlán',
        ciudad: 'Antiguo Cuscatlán',
        membresia: 'Empresarial',
        estado: 'Activo',
        fechaRegistro: '2023-11-10',
        fechaRenovacion: '2024-11-10',
        notas: 'Requiere consultoría mensual',
        tags: []
    }
];

const initialInteractions: Interaction[] = [
    {
        id: '1',
        clientId: '1',
        tipo: 'Llamada',
        descripcion: 'Consulta sobre próximas capacitaciones',
        fecha: '2024-10-14',
        usuario: 'Admin'
    },
    {
        id: '2',
        clientId: '1',
        tipo: 'Email',
        descripcion: 'Envío de información sobre evento de networking',
        fecha: '2024-10-09',
        usuario: 'Admin'
    }
];

export const useStore = create<Store>()(
    devtools(
        persist(
            (set, get) => ({
                clients: initialClients,
                memberships: initialMemberships,
                // 🔑 INICIALIZACIÓN CORREGIDA: Incluye 'Ninguna' para desvinculaciones.
                allMembershipTypes: [...initialMemberships.map(m => m.nombre as MembershipType), 'Ninguna'], 
                interactions: initialInteractions,
                tags: [],
                stats: {
                    totalClientes: 3,
                    membresiasActivas: 85,
                    ingresosMensuales: 24.5,
                    tasaRetencion: 100,
                    clientesNuevos: 0,
                    proximasRenovaciones: 0
                },

                // CLIENTES
                addClient: (client) => {
                    // 🔑 CAMBIO 1: Generar ID único para nuevos clientes
                    const newClientWithId = { ...client, id: generateId() };
                    set((state) => ({
                        clients: [...state.clients, newClientWithId]
                    }));
                    get().updateStats();
                },

                updateClient: (id, updatedClient) => {
                    set((state) => ({
                        clients: state.clients.map(c =>
                            c.id === id ? { ...c, ...updatedClient } : c
                        )
                    }));
                    get().updateStats();
                },

                deleteClient: (id) => {
                    set((state) => ({
                        clients: state.clients.filter(c => c.id !== id),
                        interactions: state.interactions.filter(i => i.clientId !== id)
                    }));
                    get().updateStats();
                },

                updateClientNotesAndPrefs: (id, payload) => {
                    set((state) => ({
                        clients: state.clients.map(c =>
                            c.id === id ? { ...c, ...payload } : c
                        )
                    }));
                },

                // MEMBRESÍAS
                addMembership: (membership) => {
                    // 🔑 CAMBIO 1: Generar ID único para nuevas membresías
                    const newMembershipWithId = { ...membership, id: generateId() };
                    set((state) => ({
                        memberships: [...state.memberships, newMembershipWithId]
                    }));
                    get().updateStats();
                },

                // Actualiza una membresía y sus dependencias en clientes.
                updateMembership: (updatedMembership) => {
                    set((state: Store) => {
                        const oldMembership = state.memberships.find(m => m.id === updatedMembership.id);
                
                        // 1. Actualizar la lista de membresías
                        const updatedMemberships = state.memberships.map(m =>
                            m.id === updatedMembership.id ? updatedMembership : m
                        );
                
                        let updatedClients = state.clients;
                        
                        // 2. Si el nombre de la membresía ha cambiado, actualizar clientes
                        if (oldMembership && oldMembership.nombre !== updatedMembership.nombre) {
                            const oldName = oldMembership.nombre;
                            const newName = updatedMembership.nombre;

                            updatedClients = state.clients.map(c => 
                                c.membresia === oldName 
                                    ? { ...c, membresia: newName as MembershipType } 
                                    : c
                            );
                        }

                        // 3. Recalcular allMembershipTypes
                        const updatedMembershipTypes = Array.from(new Set(updatedMemberships.map(m => m.nombre as MembershipType))).concat(['Ninguna']) as MembershipType[];
                        
                        const result: Partial<Store> = { 
                            memberships: updatedMemberships, 
                            clients: updatedClients as Client[],
                            allMembershipTypes: updatedMembershipTypes
                        };
                        return result;
                    });
                    get().updateStats();
                },

                // Elimina una membresía y desvincula a los clientes asociados.
                deleteMembership: (id) => {
                    set(state => {
                        const membershipToDelete = state.memberships.find(m => m.id === id);

                        if (!membershipToDelete) return state;

                        const membershipName = membershipToDelete.nombre;

                        // 🔑 CAMBIO 2: Desvincular clientes: Cambia a 'Ninguna' y marca como 'Inactivo'
                        const updatedClients = state.clients.map(c => 
                            c.membresia === membershipName 
                                ? { ...c, membresia: 'Ninguna' as MembershipType, estado: 'Inactivo' } // FIX: Cambiado a 'Ninguna'
                                : c
                        );

                        // Eliminar la membresía de la lista
                        const updatedMemberships = state.memberships.filter(m => m.id !== id);

                        // Recalcular la lista de tipos de membresía disponibles
                        const updatedMembershipTypes = Array.from(new Set(updatedMemberships.map(m => m.nombre as MembershipType))).concat(['Ninguna']) as MembershipType[];

                        return { 
                            memberships: updatedMemberships, 
                            clients: updatedClients as Client[],
                            allMembershipTypes: updatedMembershipTypes
                        } as Partial<Store>;
                    });
                    get().updateStats();
                },

                // INTERACCIONES
                addInteraction: (interaction) => {
                    // 🔑 CAMBIO 1: Generar ID único y timestamp
                    const newInteractionWithId = { 
                        ...interaction, 
                        id: generateId(),
                        createdAt: new Date().toISOString()
                    };
                    set((state) => ({
                        interactions: [...state.interactions, newInteractionWithId]
                    }));
                },

                getClientInteractions: (clientId) => {
                    return get().interactions
                        .filter(i => i.clientId === clientId)
                        // Ordenar por fecha o createdAt descendente
                        .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
                },

                deleteInteraction: (id) => {
                    set((state) => ({
                        interactions: state.interactions.filter(i => i.id !== id)
                    }));
                },

                // TAGS
                addTag: (tag) => {
                    // 🔑 CAMBIO 1: Generar ID único para el tag
                    const newTagWithId = { ...tag, id: generateId() };
                    set((state) => ({
                        tags: [...state.tags, newTagWithId]
                    }));
                },

                deleteTag: (id) => {
                    set((state) => ({
                        tags: state.tags.filter(t => t.id !== id)
                    }));
                },

                // UTILIDADES
                updateStats: () => {
                    const { clients, memberships } = get();

                    // 1. Recalcular el conteo de clientes Activos por Membresía
                    const membershipClientCounts = clients.reduce((acc, c) => {
                        if (c.estado === 'Activo' && c.membresia && c.membresia !== 'Ninguna') {
                            acc[c.membresia] = (acc[c.membresia] || 0) + 1;
                        }
                        return acc;
                    }, {} as Record<string, number>);

                    // 2. Crear una nueva lista de membresías con el conteo actualizado
                    const updatedMemberships = memberships.map(m => ({
                        ...m,
                        // 🔑 CAMBIO 3: Este campo ahora es dinámico
                        clientesActivos: membershipClientCounts[m.nombre] || 0
                    }));
                    
                    // 3. Recalcular estadísticas globales
                    const totalClientes = clients.length;
                    // Suma el total de clientes activos de los planes actualizados
                    const membresiasActivas = updatedMemberships.reduce((acc, m) => acc + m.clientesActivos, 0); 
                    
                    const activeClients = clients.filter(c => c.estado === 'Activo').length;
                    const tasaRetencion = totalClientes > 0
                        ? Math.round((activeClients / totalClientes) * 100)
                        : 0;

                    const thirtyDaysAgo = new Date();
                    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                    const clientesNuevos = clients.filter(c => {
                        const fechaRegistro = new Date(c.fechaRegistro);
                        return fechaRegistro >= thirtyDaysAgo;
                    }).length;

                    const thirtyDaysLater = new Date();
                    thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);
                    const proximasRenovaciones = clients.filter(c => {
                        if (!c.fechaRenovacion) return false;
                        const fechaRenovacion = new Date(c.fechaRenovacion);
                        return fechaRenovacion <= thirtyDaysLater && fechaRenovacion >= new Date();
                    }).length;

                    // Recalcular la lista de tipos de membresía disponibles (para mantenerla sincronizada)
                    const updatedMembershipTypes = Array.from(new Set(updatedMemberships.map(m => m.nombre as MembershipType))).concat(['Ninguna']) as MembershipType[];

                    set({
                        // 🔑 Guardar el array de membresías con los clientesActivos actualizados
                        memberships: updatedMemberships,
                        allMembershipTypes: updatedMembershipTypes,
                        stats: {
                            totalClientes,
                            membresiasActivas,
                            ingresosMensuales: 24.5,
                            tasaRetencion,
                            clientesNuevos,
                            proximasRenovaciones
                        }
                    });
                },

                searchClients: (query) => {
                    const { clients } = get();
                    const lowerQuery = query.toLowerCase();
                    return clients.filter(c =>
                        c.empresa.toLowerCase().includes(lowerQuery) ||
                        c.contacto.toLowerCase().includes(lowerQuery) ||
                        c.email.toLowerCase().includes(lowerQuery)
                    );
                },

                filterClientsByMembership: (membership) => {
                    const { clients } = get();
                    if (membership === 'Todos') return clients;
                    return clients.filter(c => c.membresia === membership);
                }
            }),
            {
                name: 'crm-storage',
                // Asegurar que solo guarde en localStorage lo que realmente se debe persistir
                partialize: (state: Store) => ({
                    clients: state.clients,
                    memberships: state.memberships,
                    interactions: state.interactions,
                    tags: state.tags,
                    allMembershipTypes: state.allMembershipTypes
                }),

                merge: (persistedState, currentState) => {
                    const p = (persistedState ?? {}) as Partial<Store>;
                    const merged = { ...currentState, ...p } as Store;
                    try {
                        // Recalcular estadísticas al cargar desde persistencia
                        merged.updateStats && merged.updateStats();
                    } catch (e) {
                    }
                    return merged;
                }
            }
        )
    )
);