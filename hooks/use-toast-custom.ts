// hooks/use-toast-custom.ts
import { useToast } from "@/hooks/use-toast";

export function useCustomToast() {
    const { toast } = useToast();

    const showSuccess = (message: string, description?: string) => {
        toast({
            title: "✅ " + message,
            description: description,
            variant: "default",
            className: "bg-green-50 border-green-200",
        });
    };

    const showError = (message: string, description?: string) => {
        toast({
            title: "❌ " + message,
            description: description,
            variant: "destructive",
        });
    };

    const showWarning = (message: string, description?: string) => {
        toast({
            title: "⚠️ " + message,
            description: description,
            className: "bg-yellow-50 border-yellow-200",
        });
    };

    const showInfo = (message: string, description?: string) => {
        toast({
            title: "ℹ️ " + message,
            description: description,
            className: "bg-blue-50 border-blue-200",
        });
    };

    return { showSuccess, showError, showWarning, showInfo };
}