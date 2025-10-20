import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">📷</span>
              </div>
              <span className="font-bold text-lg">Foto Vision</span>
            </div>
            <p className="text-background/70">Transformando tus recuerdos digitales en impresiones físicas de alta calidad.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Portafolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Precios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition">
                  Acerca de Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Carreras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@fotovision.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Av. Principal 123, Ciudad</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; 2025 Foto Vision. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
