import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/ui/contact-form";
import { siteConfig } from "@/data/config";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactoPage() {
    return (
        <div>
            <PageHeader
                title="Contacto"
                subtitle="Estamos listos para atender sus requerimientos. Contáctenos para una asesoría personalizada."
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl font-bold font-heading mb-8 text-m10-secondary uppercase">Envíenos un Mensaje</h2>
                        <ContactForm />
                    </div>

                    <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                        <h2 className="text-3xl font-bold font-heading mb-8 text-m10-secondary uppercase">Información de Contacto</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-m10-primary/20 rounded-full flex items-center justify-center text-m10-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Dirección</h3>
                                    <p className="text-gray-600">{siteConfig.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-m10-primary/20 rounded-full flex items-center justify-center text-m10-primary shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Horario de Atención</h3>
                                    <p className="text-gray-600">{siteConfig.contact.schedule}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-m10-primary/20 rounded-full flex items-center justify-center text-m10-primary shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Teléfonos</h3>
                                    <div className="flex flex-col gap-1 text-gray-600">
                                        <a href={`tel:${siteConfig.contact.phone_primary}`} className="hover:text-m10-primary">{siteConfig.contact.phone_primary}</a>
                                        <a href={`tel:${siteConfig.contact.phone_secondary}`} className="hover:text-m10-primary">{siteConfig.contact.phone_secondary}</a>
                                        <a href={`tel:${siteConfig.contact.phone_sales}`} className="hover:text-m10-primary">Ventas: {siteConfig.contact.phone_sales}</a>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-m10-primary/20 rounded-full flex items-center justify-center text-m10-primary shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Correos Electrónicos</h3>
                                    <div className="flex flex-col gap-1 text-gray-600">
                                        <a href={`mailto:${siteConfig.contact.email_contact}`} className="hover:text-m10-primary">{siteConfig.contact.email_contact}</a>
                                        <a href={`mailto:${siteConfig.contact.email_sales}`} className="hover:text-m10-primary">{siteConfig.contact.email_sales}</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 h-64 rounded-lg overflow-hidden border border-gray-200">
                            <iframe
                                src={siteConfig.contact.map_url}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación M10"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
