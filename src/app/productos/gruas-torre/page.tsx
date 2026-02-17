import { PageHeader } from "@/components/ui/page-header";
import { QuoteForm } from "@/components/ui/quote-form";
import { CheckCircle } from "lucide-react";

export default function GruasTorrePage() {
    return (
        <div>
            <PageHeader
                title="Grúas Torre"
                subtitle="Soluciones de elevación estacionaria de alto rendimiento para edificaciones en altura."
                image="https://images.unsplash.com/photo-1582046808794-0dc4c389ea1c?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Descripción General</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Especialistas en el arriendo y montaje de grúas torre de las marcas más prestigiosas del mercado (Potain, Liebherr, Comansa). Ofrecemos equipos que optimizan el rendimiento de su obra, reduciendo tiempos de traslado de materiales y aumentando la seguridad.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Nuestro servicio incluye desde el estudio de emplazamiento y fundación hasta el montaje, operación y desmontaje final.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Características y Ventajas</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Amplio rango de plumines (30m a 80m).",
                                    "Capacidades de punta desde 1.000kg.",
                                    "Sistemas de variadores de frecuencia (menor consumo).",
                                    "Cabinas ergonómicas y seguras.",
                                    "Servicio técnico disponible 24/7.",
                                    "Cumplimiento norma NCh."
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                                        <CheckCircle className="text-m10-primary mt-1 shrink-0" size={18} />
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Galería de Equipos</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group">
                                        <div className="absolute inset-0 bg-gray-300 animate-pulse flex items-center justify-center text-gray-500 text-xs">
                                            IMG {i}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT SIDEBAR - FORM */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <QuoteForm className="bg-m10-secondary text-white" defaultProduct="Grúas Torre" />
                            <div className="mt-8 bg-gray-100 p-6 rounded-xl border border-gray-200">
                                <h4 className="font-bold text-lg mb-2">Planificación de Obra</h4>
                                <p className="text-sm text-gray-600 mb-4">
                                    Realizamos visitas a terreno para definir la mejor ubicación y tipo de grúa para su proyecto.
                                </p>
                                <p className="font-bold text-m10-secondary">Llámenos: +56 2 2738 5815</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
