"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm({ className }: { className?: string }) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setSuccess(true);
    };

    if (success) {
        return (
            <div className={`bg-green-50 p-6 rounded-xl border border-green-200 text-center ${className}`}>
                <h3 className="text-xl font-bold text-green-700 mb-2">¡Gracias por contactarnos!</h3>
                <p className="text-green-600 mb-4">Su mensaje ha sido enviado correctamente.</p>
                {/* Reset form button */}
                <Button onClick={() => setSuccess(false)} variant="outline">Enviar otro mensaje</Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={`bg-gray-50 p-8 rounded-xl border border-gray-200 ${className}`}>
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <input required type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
                        <input required type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input required type="email" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                    <input required type="tel" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                    <select className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none bg-white">
                        <option>Cotización General</option>
                        <option>Soporte Técnico</option>
                        <option>Trabaja con Nosotros</option>
                        <option>Otro</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                    <textarea required rows={4} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary outline-none"></textarea>
                </div>
                <Button type="submit" className="w-full bg-m10-primary text-black font-bold h-12" disabled={loading}>
                    {loading ? "Enviando..." : <span className="flex items-center gap-2">Enviar Mensaje <Send size={16} /></span>}
                </Button>
            </div>
        </form>
    );
}
