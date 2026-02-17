import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
    image?: string;
}

export function PageHeader({ title, subtitle, className, image }: PageHeaderProps) {
    return (
        <div className={cn("bg-m10-secondary text-white py-20 relative overflow-hidden", className)}>
            {image && (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{ backgroundImage: `url(${image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-m10-secondary via-m10-secondary/90 to-transparent" />
                </>
            )}
            <div className="container mx-auto px-4 relative z-10">
                <h1 className="text-4xl md:text-5xl font-bold font-heading uppercase tracking-wide mb-4 text-m10-primary">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-xl text-gray-300 max-w-2xl font-light">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
