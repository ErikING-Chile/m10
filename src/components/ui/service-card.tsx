import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface ServiceCardProps {
    title: string;
    description: string;
    features: string[];
    image: string;
    link: string;
    ctaText?: string;
}

export function ServiceCard({
    title,
    description,
    features,
    image,
    link,
    ctaText = "Ver Detalles",
}: ServiceCardProps) {
    return (
        <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="h-48 overflow-hidden relative">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 font-heading uppercase text-m10-secondary">{title}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3">{description}</p>

                <ul className="mb-6 space-y-2 flex-grow">
                    {features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                            <Check className="text-m10-primary shrink-0 mt-0.5" size={14} />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex gap-3 mt-auto">
                    <Button asChild className="w-full" variant="outline">
                        <Link href={link} className="flex items-center justify-center gap-2 group-hover:text-m10-primary transition-colors">
                            {ctaText} <ArrowRight size={14} />
                        </Link>
                    </Button>
                    <Button asChild className="w-full bg-m10-primary text-black hover:bg-m10-primary/90 font-bold">
                        <Link href={link}>Cotizar</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
