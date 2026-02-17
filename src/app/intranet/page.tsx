"use client";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/config";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BridgePage() {
    const pathname = usePathname();
    const isIntranet = pathname.includes("intranet");
    const targetUrl = isIntranet ? siteConfig.links.intranet : siteConfig.links.clicdata;
    const title = isIntranet ? "Acceso a Intranet Colaboradores" : "Acceso a Portal Clientes (ClicData)";
    const description = isIntranet
        ? "Está a punto de acceder a la plataforma interna de colaboradores de M10."
        : "Está a punto de acceder a la plataforma de gestión y reportes para clientes.";

    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full border border-gray-100">
                <h1 className="text-2xl font-bold mb-4 font-heading">{title}</h1>
                <p className="text-gray-500 mb-8">{description}</p>

                <div className="flex flex-col gap-4">
                    <Button asChild size="lg" className="w-full bg-m10-primary text-black font-bold">
                        <Link href={targetUrl} target="_blank" rel="noopener noreferrer">
                            Continuar a la Plataforma <ExternalLink size={16} className="ml-2" />
                        </Link>
                    </Button>

                    <Button asChild variant="ghost" className="w-full">
                        <Link href="/">Cancelar y Volver</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
