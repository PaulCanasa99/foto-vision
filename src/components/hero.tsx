import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Tus Recuerdos, Impresos con Pasión
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Transformamos tus fotos digitales en impresiones físicas de alta calidad. Calidad profesional, 
              entrega rápida y servicio excepcional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Pedir Ahora
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Ver Muestras
              </Button>
            </div>
          </div>
          <div className="relative h-96 md:h-full">
            <img
              src="/beautiful-printed-photo-frames-on-display.jpg"
              alt="Printed photos showcase"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
