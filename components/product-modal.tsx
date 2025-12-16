"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Ruler, Package, Shield, Sparkles } from "lucide-react"
import { ConsultationModal } from "./consultation-modal"

interface ProductDetails {
  id: string
  name: string
  category: string
  description: string
  image: string
  features: string[]
  specs: {
    label: string
    value: string
  }[]
  colors: { name: string; hex: string }[]
}

interface ProductModalProps {
  product: ProductDetails
  trigger?: React.ReactNode
}

export function ProductModal({ product, trigger }: ProductModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="bg-transparent">
            Ver Detalles
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{product.category}</Badge>
          </div>
          <DialogTitle className="text-3xl">{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Product Image */}
          <div className="relative rounded-lg overflow-hidden bg-muted">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Features */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Sparkles className="text-primary" size={20} />
                Características
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={16} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Technical Specs */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Ruler className="text-primary" size={20} />
                Especificaciones Técnicas
              </h3>
              <div className="space-y-2">
                {product.specs.map((spec, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Available Colors */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Package className="text-primary" size={20} />
                Colores Disponibles
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-border"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                    <span className="text-sm">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Warranty */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="text-primary" size={20} />
                <h3 className="font-semibold">Garantía</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Todos nuestros productos cuentan con garantía de fábrica. Consulta términos y condiciones específicos.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground">
              ¿Necesitás ayuda para elegir? Coordiná una asesoría gratuita con nuestro equipo.
            </p>
            <ConsultationModal
              trigger={
                <Button className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                  Solicitar Asesoría Gratuita
                </Button>
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
