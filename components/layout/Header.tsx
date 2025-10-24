import { Users, LogOut } from 'lucide-react';

export default function Header() {
    return (
        <header className="bg-blue-700 text-white shadow-lg">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">CRM CASATIC</h1>
                        <p className="text-blue-100 text-sm mt-1">Sistema de Gestión de Clientes y Membresías</p>
                    </div>
                    <div className="flex items-center gap-3 bg-blue-800 px-4 py-2 rounded-lg">
                        <Users className="w-5 h-5" />
                        <div className="text-right">
                            <p className="text-sm font-medium">Usuario Demo</p>
                            <p className="text-xs text-blue-200">Administrador</p>
                        </div>
                        <div>
                            <button
                                type="button"
                                aria-label="Cerrar sesión"
                                className="ml-3 inline-flex items-center justify-center p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}