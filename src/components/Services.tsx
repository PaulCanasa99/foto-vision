import { Reveal } from "./Reveal";
import { products } from "@/data/products";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="section-title">Nuestros Servicios</h2>
            <p className="section-subtitle">
              Ofrecemos soluciones integrales de fotografía y restauración para
              preservar tus mejores momentos.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.2}>
              <div className="h-full">
                <ServiceCard product={product} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
