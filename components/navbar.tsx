"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

import { ConsultationModal } from "./consultation-modal"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-lg shadow-lg border-b border-border"
          : "bg-background/80 backdrop-blur-sm border-b border-border/50"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => scrollToSection("inicio")} className="flex items-center gap-2 group">
            <Image
              src="/images/melavini.svg"
              alt="Melavini logo"
              width={160}
              height={28}
              priority
              className="h-10 w-auto transition-transform group-hover:scale-105"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("quienes-somos")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Quiénes Somos
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("resenas")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Reseñas
            </button>
            <button
              onClick={() => scrollToSection("locales")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Locales
            </button>
            <ConsultationModal
              trigger={
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform">
                  Asesoría Gratis
                </Button>
              }
            />
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-6 space-y-4 animate-in slide-in-from-top">
            <button
              onClick={() => scrollToSection("inicio")}
              className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("quienes-somos")}
              className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium"
            >
              Quiénes Somos
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("resenas")}
              className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium"
            >
              Reseñas
            </button>
            <button
              onClick={() => scrollToSection("locales")}
              className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium"
            >
              Locales
            </button>
            <ConsultationModal
              trigger={
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Asesoría Gratis
                </Button>
              }
            />
          </div>
        )}
      </div>
    </nav>
  )
}
