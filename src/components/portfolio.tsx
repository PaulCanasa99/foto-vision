import { Card } from "@/components/ui/card"

const portfolio = [
  {
    title: "Colecciones de Bodas",
    image: "/elegant-wedding-photo-prints.jpg",
  },
  {
    title: "Retratos Familiares",
    image: "/family-portrait-prints.jpg",
  },
  {
    title: "Recuerdos de Viaje",
    image: "/travel-photography-prints.jpg",
  },
  {
    title: "Fotos Profesionales",
    image: "/professional-headshot-prints.jpg",
  },
  {
    title: "Fotografía de Eventos",
    image: "/event-photography-prints.jpg",
  },
  {
    title: "Arte Fotográfico",
    image: "/fine-art-photography-prints.jpg",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestro Trabajo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explora nuestro portafolio de impresiones fotográficas espectaculares de clientes satisfechos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
