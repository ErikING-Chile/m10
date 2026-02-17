import { PageHeader } from "@/components/ui/page-header";
import { ServiceCard } from "@/components/ui/service-card";

export default function ProductosPage() {
    return (
        <div>
            <PageHeader
                title="Nuestros Productos"
                subtitle="Explore nuestra flota de equipos de alto rendimiento disponibles para su proyecto."
                image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ServiceCard
                        title="Grúas Móviles"
                        description="Equipos versátiles para izajes rápidos y precisos. Ideales para montajes industriales y obras civiles."
                        features={["Alta capacidad de carga", "Movilidad todo terreno", "Operadores certificados"]}
                        image="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070&auto=format&fit=crop"
                        link="/productos/gruas-moviles"
                    />
                    <ServiceCard
                        title="Grúas Torre"
                        description="Soluciones de altura para grandes edificaciones. Eficiencia y seguridad en el manejo de materiales."
                        features={["Gran alcance y altura", "Menor consumo eléctrico", "Soporte técnico 24/7"]}
                        image="https://images.unsplash.com/photo-1582046808794-0dc4c389ea1c?q=80&w=2070&auto=format&fit=crop"
                        link="/productos/gruas-torre"
                    />
                    <ServiceCard
                        title="Alzaprimas & Andamios"
                        description="Sistemas de soporte y acceso seguro para trabajadores en altura. Cumplen con normativa vigente."
                        features={["Montaje rápido", "Acero galvanizado", "Certificación de calidad"]}
                        image="https://images.unsplash.com/photo-1599700403969-fde354896320?q=80&w=2000&auto=format&fit=crop"
                        link="/productos/alzaprimas-andamios"
                    />
                </div>
            </div>
        </div>
    );
}
