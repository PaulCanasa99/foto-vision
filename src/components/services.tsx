import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Printer, Zap, Shield, Truck } from "lucide-react"

const services = [
  {
    icon: Printer,
    title: "Impresiones Premium",
    description: "Impresiones de alta calidad en papel profesional con colores vibrantes y durabilidad excepcional.",
  },
  {
    icon: Zap,
    title: "Entrega Rápida",
    description: "Tus impresiones listas en 24-48 horas. Pedidos urgentes disponibles para proyectos especiales.",
  },
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Cada impresión es inspeccionada para la perfección. Garantizamos la satisfacción total.",
  },
  {
    icon: Truck,
    title: "Envío Gratis",
    description: "Envío gratuito en pedidos superiores a $50. Rastrea tu paquete en cada paso del camino.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">¿Por qué elegir Foto Vision?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Combinamos tecnología de impresión de vanguardia con un servicio al cliente excepcional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
