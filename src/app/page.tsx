import { Hero } from "@/components/ui/hero";
import { ServiceCard } from "@/components/ui/service-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/config";
import Link from "next/link";
import { ShieldCheck, HardHat, Clock, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero
        title="Arriendo de Grúas Torre y Grúas Móviles"
        subtitle="Seguridad, experiencia y soporte para proyectos exigentes en construcción y minería."
        primaryCtaText="Cotizar Ahora"
        primaryCtaLink={siteConfig.links.cotizar_external}
        secondaryCtaText="Ver Productos"
        secondaryCtaLink="/productos"
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
      />

      {/* PRODUCTS SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-heading mb-4 uppercase">Nuestros Equipos</h2>
            <div className="w-24 h-1 bg-m10-primary mx-auto rounded-full" />
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Contamos con una flota moderna y certificada para cubrir todas las necesidades de elevación y carga de su proyecto.
            </p>
          </div>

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
      </section>

      {/* WHY M10 - PILLARS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-16 h-16 bg-m10-primary/10 rounded-full flex items-center justify-center mb-6 text-m10-primary">
                <ShieldCheck size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading uppercase">Seguridad Primero</h3>
              <p className="text-gray-500">
                Nuestros estándares cumplen con las normativas más exigentes. Mantenimiento riguroso y equipos certificados.
              </p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-16 h-16 bg-m10-primary/10 rounded-full flex items-center justify-center mb-6 text-m10-primary">
                <Clock size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading uppercase">Compromiso y Tiempo</h3>
              <p className="text-gray-500">
                Sabemos que el tiempo en obra es dinero. Nos comprometemos con la disponibilidad y respuesta rápida.
              </p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-16 h-16 bg-m10-primary/10 rounded-full flex items-center justify-center mb-6 text-m10-primary">
                <HardHat size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading uppercase">Expertos Calificados</h3>
              <p className="text-gray-500">
                Operadores y técnicos con años de experiencia en grúas Liebherr, Potain, Comansa y más.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT */}
      <section className="py-0 relative">
        <div className="flex flex-col md:flex-row h-auto md:h-[500px]">
          {/* MAP */}
          <div className="w-full md:w-1/2 h-[400px] md:h-full bg-gray-200">
            <iframe
              src={siteConfig.contact.map_url}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación M10"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

          {/* INFO */}
          <div className="w-full md:w-1/2 bg-m10-secondary text-white p-12 flex flex-col justify-center">
            <h2 className="text-3xl font-bold font-heading mb-6 uppercase">Estamos Ubicados en Lampa</h2>
            <div className="space-y-6 text-gray-300">
              <div className="flex items-start gap-4">
                <MapPin className="text-m10-primary mt-1" />
                <div>
                  <p className="text-white font-bold">Dirección Central</p>
                  <p>{siteConfig.contact.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-m10-primary mt-1" />
                <div>
                  <p className="text-white font-bold">Horario de Atención</p>
                  <p>{siteConfig.contact.schedule}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Button size="lg" className="bg-m10-primary text-black font-bold w-full md:w-auto" asChild>
                <Link href="/contacto">Ir a Página de Contacto</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
