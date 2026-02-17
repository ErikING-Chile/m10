"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Send } from "lucide-react";

export function QuoteForm({ className, defaultProduct = "" }: { className?: string, defaultProduct?: string }) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setSuccess(true);
    };

    if (success) {
        return (
            <div className={`bg-green-50 p-6 rounded-xl border border-green-200 text-center ${className}`}>
                <h3 className="text-xl font-bold text-green-700 mb-2">¡Mensaje Enviado!</h3>
                <p className="text-green-600 mb-4">Hemos recibido su solicitud. Nos pondremos en contacto a la brevedad.</p>
                <Button onClick={() => setSuccess(false)} variant="outline">Enviar otra cotización</Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={`bg-white p-6 rounded-xl shadow-lg border border-gray-100 ${className}`}>
            <h3 className="text-xl font-bold font-heading mb-4 uppercase">Solicitar Cotización</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                    <input required type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Corporativo</label>
                    <input required type="email" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                    <input required type="tel" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Equipo / Servicio</label>
                    <input type="text" defaultValue={defaultProduct} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Comentarios</label>
                    <textarea rows={4} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-m10-primary focus:border-transparent outline-none transition-all"></textarea>
                </div>
                <Button type="submit" className="w-full bg-m10-primary text-black font-bold h-12" disabled={loading}>
                    {loading ? "Enviando..." : <span className="flex items-center gap-2">Enviar Solicitud <Send size={16} /></span>}
                </Button>
            </div>
        </form>
    );
}
