import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    color: 'blue' | 'green' | 'purple' | 'orange';
}

const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    orange: 'bg-orange-600',
};

const iconColorClasses = {
    blue: 'text-blue-200',
    green: 'text-green-200',
    purple: 'text-purple-200',
    orange: 'text-orange-200',
};

export default function StatsCard({ title, value, icon: Icon, color }: StatsCardProps) {
    return (
        <Card className={`${colorClasses[color]} text-white p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-white/80 text-sm font-medium mb-2">{title}</p>
                    <p className="text-4xl font-bold">{value}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl">
                    <Icon className={`w-12 h-12 ${iconColorClasses[color]}`} />
                </div>
            </div>
        </Card>
    );
}