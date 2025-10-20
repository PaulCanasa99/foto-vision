import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    number: "1",
    title: "Sube Tus Fotos",
    description: "Selecciona y sube tus fotos digitales favoritas a nuestra plataforma segura.",
  },
  {
    number: "2",
    title: "Elige Tu Formato",
    description: "Selecciona entre varios tamaños, acabados y materiales que se adapten a tu visión.",
  },
  {
    number: "3",
    title: "Revisa y Personaliza",
    description: "Previsualiza tus impresiones y haz ajustes antes de finalizar tu pedido.",
  },
  {
    number: "4",
    title: "Imprimimos y Enviamos",
    description: "Nuestro equipo imprime tus fotos con precisión y las envía a tu puerta.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Proceso Simple</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desde la subida hasta la entrega en solo cuatro pasos fáciles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="border-border h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-4">
                    {step.number}
                  </div>
                  <CardTitle className="text-foreground">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
