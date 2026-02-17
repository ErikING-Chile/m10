import { Button } from "@/components/ui/button";
import Link from "next/link";

interface HeroProps {
    title: string;
    subtitle: string;
    image?: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
}

export function Hero({
    title,
    subtitle,
    image = "/hero-placeholder.jpg",
    primaryCtaText,
    primaryCtaLink,
    secondaryCtaText,
    secondaryCtaLink,
}: HeroProps) {
    return (
        <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
                style={{ backgroundImage: `url(${image})`, backgroundPosition: 'center' }} // In production use next/image
            >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="container relative z-10 px-4 text-center">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 uppercase tracking-tight font-heading drop-shadow-md">
                    {title}
                </h1>
                <p className="text-lg md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light drop-shadow-sm">
                    {subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-m10-primary text-black hover:bg-m10-primary/90 font-bold text-lg px-8 h-12 uppercase tracking-wide" asChild>
                        <Link href={primaryCtaLink}>{primaryCtaText}</Link>
                    </Button>

                    {secondaryCtaText && secondaryCtaLink && (
                        <Button size="lg" variant="outline-white" className="font-bold text-lg px-8 h-12 uppercase tracking-wide" asChild>
                            <Link href={secondaryCtaLink}>{secondaryCtaText}</Link>
                        </Button>
                    )}
                </div>
            </div>
        </section>
    );
}
