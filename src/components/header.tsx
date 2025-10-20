"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">   
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">📷</span>
          </div>
          <span className="text-xl font-bold text-foreground">Foto Vision</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-foreground hover:text-primary transition">
            Servicios
          </a>
          <a href="#portfolio" className="text-foreground hover:text-primary transition">
            Portafolio
          </a>
          <a href="#process" className="text-foreground hover:text-primary transition">
            Proceso
          </a>
          <Button className="bg-primary hover:bg-primary/90">Comenzar</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-4">
            <a href="#services" className="block text-foreground hover:text-primary">
              Servicios
            </a>
            <a href="#portfolio" className="block text-foreground hover:text-primary">
              Portafolio
            </a>
            <a href="#process" className="block text-foreground hover:text-primary">
              Proceso
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90">Comenzar</Button>
          </div>
        </div>
      )}
    </header>
  )
}
