
'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import StatsCard from '@/components/dashboard/statscard';
import { Users, Calendar, DollarSign, TrendingUp, UserPlus, Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'; // Importamos CardContent y CardTitle
import { IncomeLineChart } from '@/components/dashboard/LineChart'; 
import { PieChart } from 'recharts';

// Componente Placeholder para el gráfico de distribución de membresías
function MembershipDistributionChart() {
  // Datos de ejemplo 
  const data = [
    { name: 'Básico', value: 45, color: '#007bff' },
    { name: 'Premium', value: 28, color: '#9333ea' },
    { name: 'Empresarial', value: 12, color: '#ea580c' },
  ];

  return (
    <Card className="col-span-3 h-full">
      <CardHeader>
        <CardTitle>Distribución de Membresías</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] flex items-center justify-center">
        {/*
          Aquí iría la implementación real del PieChart de Recharts.
          Por ahora, usamos un placeholder.
        */}
        <p className="text-gray-500">Gráfico de Pastel de Membresías (Pendiente)</p>
      </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
  const stats = useStore((state) => state.stats);
  const clients = useStore((state) => state.clients);
  const updateStats = useStore((state) => state.updateStats);

  useEffect(() => {
    updateStats();
  }, [updateStats]);

  // Obtener próximas renovaciones (lógica conservada)
  const getProximasRenovaciones = () => {
    const thirtyDaysLater = new Date();
    thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);
    
    return clients
      .filter(c => {
        if (!c.fechaRenovacion) return false;
        const fechaRenovacion = new Date(c.fechaRenovacion);
        return fechaRenovacion <= thirtyDaysLater && fechaRenovacion >= new Date();
      })
      .sort((a, b) => {
        const dateA = new Date(a.fechaRenovacion!).getTime();
        const dateB = new Date(b.fechaRenovacion!).getTime();
        return dateA - dateB;
      })
      .slice(0, 5);
  };

  const proximasRenovaciones = getProximasRenovaciones();

  return (
    <div className="p-8 space-y-8"> 
      {/* Encabezado */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Resumen general del sistema</p>
      </div>

      {/* 1. SECCIÓN DE STATS CARDS */}
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Clientes"
          value={stats.totalClientes}
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Membresías Activas"
          value={stats.membresiasActivas}
          icon={Calendar}
          color="green"
        />
        <StatsCard
          title="Ingresos Mensuales"
          value={`$${stats.ingresosMensuales}K`}
          icon={DollarSign}
          color="purple"
        />
        <StatsCard
          title="Tasa Retención"
          value={`${stats.tasaRetencion}%`}
          icon={TrendingUp}
          color="orange"
        />
        <StatsCard
          title="Clientes Nuevos"
          value={stats.clientesNuevos}
          icon={UserPlus}
          color="blue"
        />
        <StatsCard
          title="Próximas Renovaciones"
          value={stats.proximasRenovaciones}
          icon={Bell}
          color="green"
        />
      </div>

      {/* 2. SECCIÓN DE REPORTES GRÁFICOS (AÑADIDO) */}
      <div className="grid gap-6 lg:grid-cols-7 mt-6 h-full">
        {/* Gráfico de Ingresos (Ocupa 4 columnas) */}
        <IncomeLineChart />

        {/* Gráfico de Distribución (Ocupa 3 columnas) */}
        <MembershipDistributionChart />
      </div>


      {/* 3. SECCIÓN DE DETALLE DE PRÓXIMAS RENOVACIONES (MEJORADO) */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-l-4 border-blue-600 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Bell className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Próximas Renovaciones</h3>
            <p className="text-sm text-gray-600">Clientes que renovarán en los próximos 30 días</p>
          </div>
        </div>

        {proximasRenovaciones.length === 0 ? (
          <p className="text-gray-500 text-center py-4 border-t pt-6 mt-2">No hay renovaciones próximas</p>
        ) : (
          <div className="space-y-3">
            {proximasRenovaciones.map((client) => (
              <div 
                key={client.id} 
                className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-all cursor-pointer"
              >
                <div>
                  <p className="font-semibold text-gray-900">{client.empresa}</p>
                  <p className="text-sm text-gray-600">{client.contacto}</p>
                </div>
                <div className="text-right flex items-center space-x-4">
                  <span className={`text-xs px-3 py-1 font-medium rounded-full ${
                    client.membresia === 'Básico' ? 'bg-gray-100 text-gray-700' :
                    client.membresia === 'Premium' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {client.membresia}
                  </span>
                  <p className="text-sm font-medium text-blue-600 min-w-[70px]">
                    {new Date(client.fechaRenovacion!).toLocaleDateString('es-SV', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}