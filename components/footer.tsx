"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import type React from "react"
import { useEffect, useRef, useState } from "react"

import { Facebook, Instagram, Mail, MapPin, Phone, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [logoClicks, setLogoClicks] = useState(0)
  const logoResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (logoResetTimeoutRef.current) {
        clearTimeout(logoResetTimeoutRef.current)
      }
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleLogoClick = () => {
    const nextCount = logoClicks + 1

    if (logoResetTimeoutRef.current) {
      clearTimeout(logoResetTimeoutRef.current)
      logoResetTimeoutRef.current = null
    }

    if (nextCount >= 6) {
      setLogoClicks(0)
      router.push("/auth/login")
      return
    }

    setLogoClicks(nextCount)
    logoResetTimeoutRef.current = setTimeout(() => {
      setLogoClicks(0)
      logoResetTimeoutRef.current = null
    }, 2000)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Newsletter subscription:", email)
    setEmail("")
  }

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-secondary-foreground/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-2">Suscribite a nuestro newsletter</h3>
            <p className="text-secondary-foreground/80 mb-6">
              Recibí ofertas exclusivas, novedades y consejos para tu proyecto
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50"
                required
              />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0">
                <Send size={18} />
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <button onClick={handleLogoClick} className="mb-4 inline-flex items-center" aria-label="Melavini">
              <Image
                src="/images/melavini.svg"
                alt="Melavini"
                width={160}
                height={28}
                className="h-10 w-auto transition-transform hover:scale-105"
              />
            </button>
            <span className="sr-only">Melavini</span>
            <p className="text-sm text-secondary-foreground/80 mb-6 leading-relaxed">
              Revestimientos de calidad premium para transformar tus espacios. Más de 15 años de experiencia
              respaldándonos.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/p/1HKhw3Cdw4/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/melavinirevestimientos/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Navegación</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("productos")}
                  className="hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Productos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("quienes-somos")}
                  className="hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Quiénes Somos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("locales")}
                  className="hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Locales
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg mb-6">Productos</h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-primary transition-colors">Pisos Vinílicos</li>
              <li className="hover:text-primary transition-colors">Deck</li>
              <li className="hover:text-primary transition-colors">Cercos</li>
              <li className="hover:text-primary transition-colors">Muros WPC</li>
              <li className="hover:text-primary transition-colors">Césped Sintético</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contacto</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={18} className="shrink-0 mt-1 text-primary" />
                <div>
                  <p className="font-medium mb-1">Teléfono</p>
                  <a href="tel:+5491112345678" className="hover:text-primary transition-colors">
                    +54 11 1234-5678
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="shrink-0 mt-1 text-primary" />
                <div>
                  <p className="font-medium mb-1">Email</p>
                  <a href="mailto:info@melavini.com" className="hover:text-primary transition-colors">
                    info@melavini.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 mt-1 text-primary" />
                <div>
                  <p className="font-medium mb-1">Ubicación</p>
                  <p className="text-secondary-foreground/80">La Plata, Buenos Aires</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Melavini Revestimientos. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Política de Privacidad
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
