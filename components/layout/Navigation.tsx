'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, CreditCard } from 'lucide-react';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/Clientes', label: 'Clientes', icon: Users },
    { href: '/Membresias', label: 'Membresías', icon: CreditCard },
];

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="bg-white border-b border-gray-200 shadow-sm">
            <div className="overflow-x-auto">
                <div className="flex gap-1 min-w-max px-4 sm:px-6">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 font-medium transition-all relative whitespace-nowrap ${isActive
                                        ? 'text-blue-700 bg-blue-50 rounded-md'
                                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                                {isActive && (
                                    <div className="absolute -bottom-0.5 left-2 right-2 h-1 bg-blue-700 rounded-t" />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}