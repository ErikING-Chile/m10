import { PageHeader } from "@/components/ui/page-header";
import { CheckCircle } from "lucide-react";

export default function NosotrosPage() {
    return (
        <div>
            <PageHeader
                title="Nosotros"
                subtitle="Más de una década brindando soluciones de izaje y montaje industrial con los más altos estándares de seguridad."
                image="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h2 className="text-3xl font-bold font-heading mb-6 text-m10-secondary uppercase">Nuestra Historia</h2>
                        <div className="w-16 h-1 bg-m10-primary mb-6" />
                        <div className="space-y-4 text-gray-600 leading-relaxed">
                            <p>
                                M10 nació con la visión de profesionalizar y elevar el estándar en el servicio de arriendo de grúas en Chile. Desde nuestros inicios, nos hemos enfocado en entender las necesidades críticas de la construcción y la minería, donde la seguridad y la precisión no son negociables.
                            </p>
                            <p>
                                A lo largo de los años, hemos participado en proyectos emblemáticos, consolidando un equipo humano altamente calificado y una flota de maquinaria que se mantiene a la vanguardia tecnológica.
                            </p>
                            <p>
                                Hoy, seguimos creciendo con el mismo compromiso: ser un socio estratégico que aporta valor, eficiencia y seguridad a cada obra.
                            </p>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=2070&auto=format&fit=crop")' }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-m10-primary">
                        <h3 className="text-2xl font-bold font-heading mb-4 text-m10-primary">Misión</h3>
                        <p className="text-gray-700">
                            Proveer soluciones integrales de izaje y montaje con excelencia operativa, garantizando la seguridad de las personas y la continuidad de los proyectos de nuestros clientes, mediante equipos modernos y personal experto.
                        </p>
                    </div>
                    <div className="bg-m10-secondary text-white p-8 rounded-xl border-l-4 border-m10-primary">
                        <h3 className="text-2xl font-bold font-heading mb-4 text-m10-primary">Visión</h3>
                        <p className="text-gray-300">
                            Ser reconocidos como el referente líder en servicios de grúas y andamios en la región, destacando por nuestra capacidad de respuesta, innovación tecnológica y cultura de seguridad intransable.
                        </p>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-bold font-heading mb-10 text-center uppercase">Nuestros Valores</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            "Seguridad ante todo",
                            "Compromiso con el cliente",
                            "Transparencia y honestidad",
                            "Mejora continua"
                        ].map((valor, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-4 bg-white shadow-sm border border-gray-100 rounded-lg">
                                <CheckCircle className="text-m10-primary shrink-0" />
                                <span className="font-bold text-gray-800">{valor}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
