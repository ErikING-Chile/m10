import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, ExternalLink } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-m10-secondary text-gray-300 py-12 border-t-4 border-m10-primary">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* COL 1: Brand */}
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4 font-heading">M10 GRÚAS</h3>
                    <p className="mb-4 text-sm leading-relaxed">
                        Especialistas en arriendo de grúas torre y grúas móviles para la construcción y minería.
                        Seguridad, confianza y experiencia en cada izaje.
                    </p>
                    <div className="flex gap-4">
                        <Link href={siteConfig.links.linkedin} className="hover:text-m10-primary transition-colors"><Linkedin size={20} /></Link>
                        <Link href={siteConfig.links.facebook} className="hover:text-m10-primary transition-colors"><Facebook size={20} /></Link>
                        <Link href={siteConfig.links.instagram} className="hover:text-m10-primary transition-colors"><Instagram size={20} /></Link>
                    </div>
                </div>

                {/* COL 2: Links */}
                <div>
                    <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Navegación</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/" className="hover:text-m10-primary transition-colors">Inicio</Link></li>
                        <li><Link href="/nosotros" className="hover:text-m10-primary transition-colors">Nosotros</Link></li>
                        <li><Link href="/productos" className="hover:text-m10-primary transition-colors">Productos</Link></li>
                        <li><Link href="/politica-calidad" className="hover:text-m10-primary transition-colors">Política de Calidad</Link></li>
                        <li><Link href="/contacto" className="hover:text-m10-primary transition-colors">Contacto</Link></li>
                    </ul>
                </div>

                {/* COL 3: Contact */}
                <div>
                    <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Contacto</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex gap-3 items-start">
                            <MapPin className="text-m10-primary mt-1 shrink-0" size={16} />
                            <span>{siteConfig.contact.address}</span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Phone className="text-m10-primary shrink-0" size={16} />
                            <div className="flex flex-col">
                                <a href={`tel:${siteConfig.contact.phone_primary}`} className="hover:text-white">{siteConfig.contact.phone_primary}</a>
                                <a href={`tel:${siteConfig.contact.phone_sales}`} className="hover:text-white">{siteConfig.contact.phone_sales}</a>
                            </div>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Mail className="text-m10-primary shrink-0" size={16} />
                            <a href={`mailto:${siteConfig.contact.email_contact}`} className="hover:text-white">{siteConfig.contact.email_contact}</a>
                        </li>
                    </ul>
                </div>

                {/* COL 4: External */}
                <div>
                    <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Accesos</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link href="/intranet" className="flex items-center gap-2 hover:text-m10-primary transition-colors">
                                <span>Intranet Colaboradores</span>
                                <ExternalLink size={14} />
                            </Link>
                        </li>
                        <li>
                            <Link href="/clicdata" className="flex items-center gap-2 hover:text-m10-primary transition-colors">
                                <span>Portal Clientes (ClicData)</span>
                                <ExternalLink size={14} />
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                <p>&copy; {new Date().getFullYear()} M10 Grúas. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}
