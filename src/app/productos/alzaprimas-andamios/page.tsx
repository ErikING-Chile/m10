import { PageHeader } from "@/components/ui/page-header";
import { QuoteForm } from "@/components/ui/quote-form";
import { siteConfig } from "@/data/config";
import { Button } from "@/components/ui/button";
import { CheckCircle, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function AndamiosPage() {
    return (
        <div>
            <PageHeader
                title="Alzaprimas & Andamios"
                subtitle="Sistemas de andamiaje y soporte temporal certificados para la construcción."
                image="https://images.unsplash.com/photo-1599700403969-fde354896320?q=80&w=2000&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Descripción General</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Ofrecemos soluciones integrales en andamios multidireccionales y sistemas de alzaprimado. Nuestros equipos destacan por su facilidad de montaje, versatilidad y seguridad, cumpliendo con todas las exigencias de la normativa chilena para trabajos en altura.
                            </p>

                            {/* PARTNER CTA */}
                            <div className="bg-yellow-50 border-l-4 border-m10-primary p-6 my-8 rounded-r-lg">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Alianza Estratégica</h3>
                                <p className="text-gray-600 mb-4">
                                    Trabajamos junto a partners líderes en el rubro del andamiaje para ofrecerle el mejor stock y disponibilidad.
                                </p>
                                <Button asChild size="sm" variant="outline">
                                    <Link href={siteConfig.links.partner_andamios} target="_blank">
                                        Ir al sitio del partner <ExternalLink size={14} className="ml-2" />
                                    </Link>
                                </Button>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold font-heading mb-6 text-m10-secondary uppercase">Características y Ventajas</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Andamios multidireccionales certificados.",
                                    "Alzaprimas de alta capacidad de carga.",
                                    "Sistemas modulares flexibles.",
                                    "Acero galvanizado de alta resistencia.",
                                    "Disponibilidad inmediata.",
                                    "Asesoría en cubicación y montaje."
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                                        <CheckCircle className="text-m10-primary mt-1 shrink-0" size={18} />
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT SIDEBAR - FORM */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <QuoteForm className="bg-m10-secondary text-white" defaultProduct="Andamios y Alzaprimas" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
