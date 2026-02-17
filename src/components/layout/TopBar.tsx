import { siteConfig } from "@/data/config";
import { Mail, Phone, Facebook, Instagram, Linkedin, ExternalLink } from "lucide-react";
import Link from "next/link";

export function TopBar() {
    return (
        <div className="bg-m10-secondary text-m10-secondary-foreground py-2 text-sm hidden md:block">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <a href={`tel:${siteConfig.contact.phone_primary}`} className="flex items-center gap-2 hover:text-m10-primary transition-colors">
                        <Phone size={14} />
                        <span>{siteConfig.contact.phone_primary} / {siteConfig.contact.phone_secondary}</span>
                    </a>
                    <a href={`mailto:${siteConfig.contact.email_contact}`} className="flex items-center gap-2 hover:text-m10-primary transition-colors">
                        <Mail size={14} />
                        <span>{siteConfig.contact.email_contact}</span>
                    </a>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4 border-r border-gray-700 pr-6">
                        <Link href={siteConfig.links.linkedin} className="hover:text-m10-primary transition-colors"><Linkedin size={16} /></Link>
                        <Link href={siteConfig.links.facebook} className="hover:text-m10-primary transition-colors"><Facebook size={16} /></Link>
                        <Link href={siteConfig.links.instagram} className="hover:text-m10-primary transition-colors"><Instagram size={16} /></Link>
                    </div>
                    <Link href="/intranet" className="flex items-center gap-2 font-not-active-link hover:text-m10-primary transition-colors">
                        <span>Portal Clientes</span>
                        <ExternalLink size={14} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
