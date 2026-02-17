import { PageHeader } from "@/components/ui/page-header";
import { QuoteForm } from "@/components/ui/quote-form";
import { CheckCircle } from "lucide-react";

export default function GruasMovilesPage() {
    return (
        <div>
            <PageHeader
                title="Grúas Móviles"
                subtitle="Potencia y versatilidad para izajes industriales y movimiento de carga en faena."
                image="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Descripción General</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Nuestra flota de grúas móviles está compuesta por equipos de última generación de marcas líderes como Liebherr y Grove. Diseñadas para ofrecer la máxima eficiencia en tiempos de montaje y operación, estas máquinas son ideales para proyectos que requieren rapidez y precisión.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Contamos con una variada gama de tonelajes para adaptarnos a las necesidades específicas de su obra, desde maniobras en espacios reducidos hasta grandes izajes en minería e infraestructura.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Características y Ventajas</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Capacidad de carga desde 30 a 200 toneladas.",
                                    "Plumas telescópicas de largo alcance.",
                                    "Sistemas de seguridad LMI integrados.",
                                    "Rápido despliegue en terreno.",
                                    "Operadores certificados con experiencia en minería.",
                                    "Mantenimiento preventivo riguroso."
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
                            <QuoteForm className="bg-m10-secondary text-white" defaultProduct="Grúas Móviles" />
                            <div className="mt-8 bg-gray-100 p-6 rounded-xl border border-gray-200">
                                <h4 className="font-bold text-lg mb-2">¿Necesita Asesoría?</h4>
                                <p className="text-sm text-gray-600 mb-4">
                                    Nuestros ingenieros pueden ayudarle a seleccionar el equipo adecuado para su maniobra.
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
