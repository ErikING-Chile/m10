import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

export default function PoliticaCalidadPage() {
    const pdfUrl = "/politica-calidad.pdf"; // Placeholder path

    return (
        <div>
            <PageHeader
                title="Política de Calidad"
                subtitle="Nuestro compromiso con la excelencia y la mejora continua."
                image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mb-12">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b pb-6">
                            <div>
                                <h2 className="text-2xl font-bold font-heading mb-2 text-m10-secondary">Documento Oficial</h2>
                                <p className="text-gray-500 text-sm">Versión vigente 2024</p>
                            </div>
                            <Button className="bg-m10-primary text-black font-bold" asChild>
                                <a href={pdfUrl} download>
                                    <Download size={18} className="mr-2" /> Descargar PDF
                                </a>
                            </Button>
                        </div>

                        {/* PDF VIEWER PLACEHOLDER/IFRAME */}
                        <div className="w-full h-[600px] bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center relative overflow-hidden">
                            {/* In a real scenario, use an iframe to the public PDF URL */}
                            <iframe src={pdfUrl} className="w-full h-full" title="Política de Calidad M10">
                                <div className="text-center p-6">
                                    <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                                    <p className="text-gray-500 mb-4">Su navegador no puede visualizar este PDF.</p>
                                    <Button variant="outline" asChild>
                                        <a href={pdfUrl} target="_blank" rel="noopener noreferrer">Abrir en nueva pestaña</a>
                                    </Button>
                                </div>
                            </iframe>
                        </div>
                    </div>

                    <div className="prose max-w-none text-gray-600">
                        <h3 className="text-xl font-bold font-heading mb-4 text-m10-secondary uppercase">Principios Fundamentales</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Garantizar la satisfacción de nuestros clientes mediante servicios seguros y eficientes.</li>
                            <li>Cumplir rigurosamente con la normativa legal vigente y los requisitos aplicables.</li>
                            <li>Promover la capacitación constante de nuestro personal técnico y operativo.</li>
                            <li>Mantener nuestros equipos con los más altos estándares de mantenimiento preventivo.</li>
                            <li>Fomentar una cultura de prevención de riesgos en todas nuestras operaciones.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
