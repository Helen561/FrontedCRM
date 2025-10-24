
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IncomeData {
    month: string;
    ingresos: number;
}

// Datos de ejemplo simulados 
const data: IncomeData[] = [
    { month: 'Ene', ingresos: 18500 },
    { month: 'Feb', ingresos: 20100 },
    { month: 'Mar', ingresos: 21500 },
    { month: 'Abr', ingresos: 24500 }, 
    { month: 'May', ingresos: 23900 },
    { month: 'Jun', ingresos: 26100 },
];

export function IncomeLineChart() {
    return (
        <Card className="col-span-4 h-full"> {/* Usamos la Card de shadcn */}
            <CardHeader>
                <CardTitle>Tendencia de Ingresos por Membresías</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="month" stroke="#888888" fontSize={12} />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickFormatter={(value) => `$${value.toLocaleString()}`}
                        />
                        <Tooltip
                            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Ingresos']}
                            labelFormatter={(label) => `Mes: ${label}`}
                        />
                        <Legend wrapperStyle={{ paddingTop: 10 }} />
                        <Line
                            type="monotone"
                            dataKey="ingresos"
                            stroke="#007bff" 
                            activeDot={{ r: 8 }}
                            strokeWidth={2}
                        />
                    </RechartsLineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}