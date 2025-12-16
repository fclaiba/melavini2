"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ConsultationModal } from "@/components/consultation-modal"
import { ProductModal } from "@/components/product-modal"
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Home,
  MapPin,
  Package,
  Phone,
  Star,
  Users,
} from "lucide-react"
export default function HomePage() {

  const catalogs = [
    {
      id: "pisos-vinilicos-spc",
      title: "Pisos Vinílicos SPC",
      description: "Sistema click de alta resistencia",
      image: "/modern-interior-vinyl-flooring-stylish-room.jpg",
      details: {
        id: "pisos-vinilicos-spc",
        name: "Pisos Vinílicos SPC",
        category: "Revestimientos",
        description:
          "Pisos SPC con núcleo rígido, textura sincronizada y máxima estabilidad dimensional para alto tránsito.",
        image: "/vinyl-flooring-samples-collection.jpg",
        features: [
          "Sistema click uniclic que agiliza la instalación flotante sin adhesivos.",
          "100% resistentes al agua y a las variaciones de temperatura.",
          "Capa de uso comercial con tratamiento antideslizante y antibacteriano.",
        ],
        specs: [
          { label: "Espesor total", value: "5.5 mm" },
          { label: "Capa de uso", value: "0.5 mm" },
          { label: "Formato tablas", value: "1220 x 180 mm" },
        ],
        colors: [
          { name: "Roble Nórdico", hex: "#d7c9b6" },
          { name: "Nogal Urbano", hex: "#7a5c3a" },
          { name: "Gris Cemento", hex: "#8e8f8c" },
        ],
      },
    },
    {
      id: "pisos-melaminicos",
      title: "Pisos Melamínicos",
      description: "Laminados con textura real",
      image: "/living-room-interior-empty-floor.jpg",
      details: {
        id: "pisos-melaminicos",
        name: "Pisos Melamínicos AC4/AC5",
        category: "Revestimientos",
        description:
          "Colección de pisos flotantes melamínicos con sistemas antimoho y protección antihumedad para uso residencial y comercial.",
        image: "/modern-living-room.png",
        features: [
          "Superficie con sincronización de veta y resistencia AC4/AC5.",
          "Sistema de encastre clic con sellado perimetral antihumedad.",
          "Compatibles con losa radiante y fáciles de mantener.",
        ],
        specs: [
          { label: "Espesor", value: "8 • 10 • 12 mm" },
          { label: "Tratamiento", value: "Overlay melamínico anti-rayas" },
          { label: "Base", value: "HDF de alta densidad" },
        ],
        colors: [
          { name: "Roble Natural", hex: "#d8c1a3" },
          { name: "Nogal Select", hex: "#8c5d39" },
          { name: "Gris Urbano", hex: "#7c7b77" },
        ],
      },
    },
    {
      id: "zocalos",
      title: "Zócalos",
      description: "Eps, MDF y madera",
      image: "/baseboard-trim-finishing.jpg",
      details: {
        id: "zocalos",
        name: "Zócalos Decorativos",
        category: "Terminaciones",
        description:
          "Colección de zócalos en EPS, MDF hidrófugo y madera maciza para completar cualquier proyecto con una terminación impecable.",
        image: "/baseboard-trim-finishing.jpg",
        features: [
          "Perfiles rectos y curvos listos para pintar o laquear.",
          "Sistema de fijación oculta con clips y cantoneras a juego.",
          "Opciones hidrorrepelentes aptas para baños y cocinas.",
        ],
        specs: [
          { label: "Alturas disponibles", value: "7 • 10 • 12 • 15 cm" },
          { label: "Largos estándar", value: "2400 mm" },
          { label: "Materiales", value: "EPS, MDF RH, madera maciza" },
        ],
        colors: [
          { name: "Blanco Nevado", hex: "#f5f5f5" },
          { name: "Roble Claro", hex: "#d1b79c" },
          { name: "Antracita", hex: "#3d3d3d" },
        ],
      },
    },
    {
      id: "deck",
      title: "Deck",
      description: "WPC y madera natural",
      image: "/deck-exterior-poolside.jpg",
      details: {
        id: "deck",
        name: "Deck WPC & Madera",
        category: "Exterior",
        description:
          "Tablas para decks residenciales y comerciales en versiones WPC co-extrudado y madera dura estabilizada.",
        image: "/outdoor-deck-poolside.jpg",
        features: [
          "Protección UV que evita decoloraciones por exposición solar.",
          "Superficie antideslizante ideal para bordes de piscina y terrazas.",
          "Sistema de fijación oculta con clips inoxidables y estructura metálica.",
        ],
        specs: [
          { label: "Formato WPC", value: "2200 x 140 x 25 mm" },
          { label: "Formato madera", value: "Accoya® & Lapacho" },
          { label: "Garantía", value: "10 años contra pudrición" },
        ],
        colors: [
          { name: "Teca", hex: "#a0663b" },
          { name: "Wengué", hex: "#4a3b31" },
          { name: "Gris Patinado", hex: "#7f7570" },
        ],
      },
    },
    {
      id: "cercos",
      title: "Cercos",
      description: "Seguridad perimetral",
      image: "/fence-perimeter-solutions.jpg",
      details: {
        id: "cercos",
        name: "Cercos Perimetrales",
        category: "Exterior",
        description:
          "Sistemas de cerramiento modulares para residencias, barrios cerrados y proyectos corporativos con altos estándares de protección.",
        image: "/modern-fencing-solutions.jpg",
        features: [
          "Paneles autoportantes con terminación horneada anticorrosiva.",
          "Compatibles con portones automatizados y cercos eléctricos.",
          "Instalación rápida con postes galvanizados y herrajes incluidos.",
        ],
        specs: [
          { label: "Alturas", value: "1.80 • 2.00 • 2.20 m" },
          { label: "Material", value: "Acero galvanizado + pintura poliéster" },
          { label: "Accesorios", value: "Portones corredizos y batientes" },
        ],
        colors: [
          { name: "Gris Urbano", hex: "#4a4f55" },
          { name: "Blanco Polar", hex: "#dfe4ea" },
          { name: "Negro Grafito", hex: "#2c2f33" },
        ],
      },
    },
    {
      id: "wall-panel",
      title: "Wall Panel",
      description: "Interior y exterior",
      image: "/wpc-composite-wall-panels.jpg",
      details: {
        id: "wall-panel",
        name: "Paneles Revestimiento Wall Panel",
        category: "Revestimientos",
        description:
          "Paneles compuestos listos para interior y exterior con apariencia de madera o cemento para crear superficies continuas.",
        image: "/wpc-wall-panels-modern.jpg",
        features: [
          "Texturas 3D con ranuras lineales y acabados premium.",
          "Resistentes a la humedad, rayos UV y golpes cotidianos.",
          "Incluye perfiles de terminación y clips ocultos.",
        ],
        specs: [
          { label: "Dimensiones", value: "2900 x 219 x 26 mm" },
          { label: "Aplicación", value: "Interior y exterior" },
          { label: "Composición", value: "60% madera + 40% polímeros" },
        ],
        colors: [
          { name: "Cedro", hex: "#caa07a" },
          { name: "Ébano", hex: "#5b463a" },
          { name: "Arena", hex: "#a5937b" },
        ],
      },
    },
    {
      id: "jardines-verticales",
      title: "Jardines Verticales",
      description: "Verde sin mantenimiento",
      image: "/vertical-garden-green-wall.jpg",
      details: {
        id: "jardines-verticales",
        name: "Jardines Verticales Premium",
        category: "Decoración",
        description:
          "Paneles de vegetación artificial con densidad realista, protección UV y módulos combinables para proyectos interiores y exteriores.",
        image: "/vertical-garden-wall.jpg",
        features: [
          "Paneles flexibles que se adaptan a muros curvos o planos.",
          "Pigmentos estabilizados UV que mantienen el color intenso.",
          "Incluye sistema de fijación rápida para montaje sin herramientas especiales.",
        ],
        specs: [
          { label: "Medida panel", value: "1000 x 1000 mm" },
          { label: "Densidad", value: "1150 g/m²" },
          { label: "Aplicación", value: "Interior y exterior" },
        ],
        colors: [
          { name: "Verde Lima", hex: "#6fa64e" },
          { name: "Helecho Botánico", hex: "#3d5f2a" },
          { name: "Musgo Profundo", hex: "#4b7f39" },
        ],
      },
    },
    {
      id: "cielorraso-pvc",
      title: "Cielorraso PVC",
      description: "Soluciones livianas",
      image: "/ceiling-panels-interior.jpg",
      details: {
        id: "cielorraso-pvc",
        name: "Cielorraso PVC Premium",
        category: "Interior",
        description:
          "Líneas de cielorraso PVC con terminación satinada, perfiles ocultos y excelente comportamiento frente a la humedad.",
        image: "/ceiling-panels-interior-design.jpg",
        features: [
          "Placas livianas y fáciles de limpiar con detergente neutro.",
          "Aislación térmica y acústica mejorada frente a techos tradicionales.",
          "Instalación en seco con perfilería de aluminio anodizado.",
        ],
        specs: [
          { label: "Ancho lámina", value: "200 mm" },
          { label: "Largo estándar", value: "6 m" },
          { label: "Espesor", value: "8 mm" },
        ],
        colors: [
          { name: "Blanco Satinado", hex: "#f0f2f5" },
          { name: "Haya", hex: "#d7b08a" },
          { name: "Gris Perla", hex: "#b7bec5" },
        ],
      },
    },
    {
      id: "murales",
      title: "Murales",
      description: "Piezas artísticas a medida",
      image: "/room-floor-visualization-mockup.jpg",
      details: {
        id: "murales",
        name: "Murales Decorativos",
        category: "Decoración",
        description:
          "Murales impresos y texturizados de gran formato con opciones vinílicas, textiles y acústicas para personalizar ambientes.",
        image: "/modern-bathroom.png",
        features: [
          "Impresión de alta definición con tintas UV eco-friendly.",
          "Opciones lavables y antibacterianas para áreas de alto tránsito.",
          "Diseños personalizados a partir de renders o banco propio de imágenes.",
        ],
        specs: [
          { label: "Ancho máximo", value: "3.20 m sin uniones visibles" },
          { label: "Materiales", value: "Vinílico, textil, acústico" },
          { label: "Instalación", value: "Con adhesivo acrílico y sellado UV" },
        ],
        colors: [
          { name: "Neutral Soft", hex: "#f2eee6" },
          { name: "Duna Dorada", hex: "#c3a368" },
          { name: "Azul Nocturno", hex: "#32364a" },
        ],
      },
    },
    {
      id: "cesped-sintetico",
      title: "Césped Sintético",
      description: "Terminación siempre verde",
      image: "/synthetic-grass-lawn.jpg",
      details: {
        id: "cesped-sintetico",
        name: "Césped Sintético Pro",
        category: "Exterior",
        description:
          "Gamas de césped sintético de fibras altas y medias con tecnología cool-touch y drenaje doble capa para espacios residenciales y deportivos.",
        image: "/synthetic-grass-lawn-green.jpg",
        features: [
          "Fibras con memoria que recuperan su forma después del uso.",
          "Base drenante con perforaciones para evitar encharcamientos.",
          "Tratamiento antibacteriano y anti-UV para uso seguro.",
        ],
        specs: [
          { label: "Altura fibra", value: "25 • 35 • 45 mm" },
          { label: "Densidad", value: "18900 puntadas/m²" },
          { label: "Garantía", value: "8 años" },
        ],
        colors: [
          { name: "Verde Primavera", hex: "#5faa3a" },
          { name: "Oliva Natural", hex: "#7a9f3a" },
          { name: "Verde Bosque", hex: "#3f6321" },
        ],
      },
    },
    {
      id: "placas-uv",
      title: "Placas UV",
      description: "Protección y luz filtrada",
      image: "/ceiling-panels-interior-design.jpg",
      details: {
        id: "placas-uv",
        name: "Placas UV Translúcidas",
        category: "Cubiertas",
        description:
          "Placas de policarbonato y acrílico con filtro UV doble cara para cubiertas livianas, galerías y lucarnas iluminadas.",
        image: "/modern-showroom-interior-with-flooring-displays.jpg",
        features: [
          "Bloqueo del 99% de los rayos UV nocivos con alta transmisión lumínica.",
          "Disponible en versiones alveolar, compacto y acanalado.",
          "Resistencia al granizo y golpes gracias a su estructura celular.",
        ],
        specs: [
          { label: "Espesores", value: "4 • 6 • 10 mm" },
          { label: "Ancho útil", value: "1.05 m" },
          { label: "Garantía", value: "12 años contra amarilleo" },
        ],
        colors: [
          { name: "Cristal", hex: "#f9f9f9" },
          { name: "Hielo", hex: "#d0d5e3" },
          { name: "Azul Sky", hex: "#b0b6c7" },
        ],
      },
    },
    {
      id: "vigas-wpc",
      title: "Vigas WPC",
      description: "Estructuras decorativas",
      image: "/wpc-wall-panels.png",
      details: {
        id: "vigas-wpc",
        name: "Vigas Decorativas WPC",
        category: "Revestimientos",
        description:
          "Vigas huecas y macizas de WPC para cielorrasos, pérgolas y frentes ventilados con apariencia de madera natural.",
        image: "/wpc-wall-panels.png",
        features: [
          "No requieren mantenimiento ni barnices periódicos.",
          "Livianas y fáciles de fijar con perfiles metálicos o de aluminio.",
          "Coeficiente de dilatación controlado para climas extremos.",
        ],
        specs: [
          { label: "Secciones", value: "50x50 • 70x100 • 100x150 mm" },
          { label: "Largos", value: "2900 • 5800 mm" },
          { label: "Composición", value: "60% madera reciclada + 40% HDPE" },
        ],
        colors: [
          { name: "Castaño", hex: "#9f6b49" },
          { name: "Nogal Ahumado", hex: "#5c4737" },
          { name: "Arena Suave", hex: "#c1a27d" },
        ],
      },
    },
    {
      id: "placas-piedra-flexibles",
      title: "Placas de Piedra Flexibles",
      description: "Revestí sin demoler",
      image: "/decorative-wall-panels.jpg",
      details: {
        id: "placas-piedra-flexibles",
        name: "Placas Piedra Flexibles",
        category: "Revestimientos",
        description:
          "Láminas ultrafinas de piedra natural con respaldo flexible que se adaptan a superficies curvas y reducen tiempos de obra.",
        image: "/decorative-wall-panels.jpg",
        features: [
          "Compuestas por lámina de piedra natural y soporte de fibra de vidrio.",
          "Instalación directa sobre cerámica existente o placas de yeso.",
          "Peso ultraliviano que facilita colocación en interiores y exteriores.",
        ],
        specs: [
          { label: "Dimensión estándar", value: "1220 x 610 mm" },
          { label: "Espesor", value: "2 • 3 mm" },
          { label: "Aplicación", value: "Muros, columnas, mobiliario" },
        ],
        colors: [
          { name: "Arena Himalaya", hex: "#bca58c" },
          { name: "Pizarra Cobre", hex: "#8a6f55" },
          { name: "Travertino Claro", hex: "#d7c6b2" },
        ],
      },
    },
    {
      id: "pulido-hidrolaqueado",
      title: "Pulido e Hidrolaqueado",
      description: "Restauración de pisos de madera",
      image: "/professional-flooring-installation.jpg",
      details: {
        id: "pulido-hidrolaqueado",
        name: "Servicio de Pulido e Hidrolaqueado",
        category: "Servicios",
        description:
          "Servicio profesional para renovar pisos de madera con lijado por etapas y terminación hidrolaqueada de alta resistencia.",
        image: "/professional-floor-installation-worker.jpg",
        features: [
          "Equipos con aspiración integrada que minimizan la generación de polvo.",
          "Aplicación de selladores y lacas al agua de bajo VOC.",
          "Opciones de terminación mate, satinado o semibrillo.",
        ],
        specs: [
          { label: "Proceso", value: "Lijado triple grano + sellado + 3 manos de laca" },
          { label: "Tiempo estimado", value: "24-48 hs según metraje" },
          { label: "Aplicaciones", value: "Viviendas, locales comerciales y hoteles" },
        ],
        colors: [
          { name: "Natural Mate", hex: "#d2aa71" },
          { name: "Miel Satinado", hex: "#b38046" },
          { name: "Roble Antiguo", hex: "#e8cda1" },
        ],
      },
    },
  ]

  const reviews = [
    {
      id: "camila-lopez",
      name: "Camila López",
      role: "Arquitecta residencial",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      quote:
        "Trabajar con Melavini fue clave para entregar un proyecto impecable. La calidad de los pisos y el soporte técnico marcaron la diferencia.",
    },
    {
      id: "martin-ruiz",
      name: "Martín Ruíz",
      role: "Director de Obra • Constructora MR",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      quote:
        "Valoramos la puntualidad y la asistencia durante la instalación. El catálogo es completo y siempre tienen stock para obras grandes.",
    },
    {
      id: "sofia-giordano",
      name: "Sofía Giordano",
      role: "Diseñadora de interiores",
      avatar: "/placeholder-user.jpg",
      rating: 4,
      quote:
        "Las opciones de revestimientos decorativos nos permiten proponer espacios únicos. Además, la asesoría comercial es rapidísima.",
    },
    {
      id: "federico-guzman",
      name: "Federico Guzmán",
      role: "Gerente de Compras • Grupo Hotelero FG",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      quote:
        "Renovamos habitaciones y áreas comunes sin demoras. Los productos vinílicos resisten alto tránsito y el equipo respondió a cada consulta.",
    },
    {
      id: "valentina-rossi",
      name: "Valentina Rossi",
      role: "Propietaria de salón de eventos",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      quote:
        "La instalación del deck exterior quedó perfecta. Nos guiaron en todo el proceso y ahora nuestros clientes disfrutan un espacio premium.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section - MEJORADO */}
      <section
        id="inicio"
        className="relative bg-gradient-to-br from-background via-primary/5 to-background py-20 md:py-32"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary">
                  5+ años transformando espacios
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
                DISEÑO Y CALIDAD{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  PARA TUS PISOS
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                La mayor variedad de revestimientos y la mejor calidad del mercado. Transformá tus espacios con nuestros
                productos premium y asesoramiento profesional.
              </p>

              {/* Trust indicators */}
              <div className="grid grid-cols-3 gap-6 py-6 border-y border-border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">150+</div>
                  <div className="text-sm text-muted-foreground">Clientes satisfechos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfacción</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">5+</div>
                  <div className="text-sm text-muted-foreground">Años de experiencia</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <ConsultationModal
                  trigger={
                    <Button
                      size="lg"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform"
                    >
                      Agendar Asesoría Gratuita <ArrowRight className="ml-2" size={20} />
                    </Button>
                  }
                />
                <Button
                  onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}
                  size="lg"
                  variant="outline"
                  className="hover:border-primary hover:text-primary-foreground"
                >
                  Ver Catálogos
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/0 rounded-2xl blur-2xl" />
              <img
                src="/modern-interior-vinyl-flooring-stylish-room.jpg"
                alt="Espacio con pisos Melavini"
                className="relative rounded-2xl shadow-2xl w-full hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hero CTA Banner */}
      <section className="-mt-12 md:-mt-16 relative z-10">
        <div className="container mx-auto px-4">
          <Card className="shadow-xl border-2 border-primary/10 bg-background/95 backdrop-blur">
            <CardHeader className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <CardTitle className="text-2xl md:text-3xl">¿Listo para comenzar con tu proyecto?</CardTitle>
                <CardDescription className="text-base md:text-lg">
                  Coordiná una asesoría gratuita y recibí una propuesta personalizada para tus espacios.
                </CardDescription>
              </div>
              <ConsultationModal
                trigger={
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full md:w-auto">
                    Agendar asesoría gratuita
                  </Button>
                }
              />
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* About Section - MEJORADO */}
      <section id="quienes-somos" className="py-24 bg-muted/30 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-4">
                  Nuestra Misión
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                  Más que revestimientos, <span className="text-primary">creamos hogares</span>
                </h2>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                En Melavini Revestimientos nos enfocamos en ofrecer soluciones completas que transforman y embellecen
                los espacios, creando ambientes únicos y funcionales con productos de la más alta calidad.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 p-6 bg-background rounded-xl border-2 border-border hover:border-primary/50 transition-colors">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="text-primary" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Calidad Asegurada</h3>
                    <p className="text-muted-foreground">
                      Trabajamos exclusivamente con las mejores marcas internacionales para garantizar productos de
                      primera calidad y durabilidad excepcional.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 bg-background rounded-xl border-2 border-border hover:border-primary/50 transition-colors">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="text-primary" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Asesoramiento Profesional</h3>
                    <p className="text-muted-foreground">
                      Nuestro equipo especializado te acompaña en cada etapa del proyecto, desde la elección hasta la
                      instalación final.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 bg-background rounded-xl border-2 border-border hover:border-primary/50 transition-colors">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="text-primary" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Variedad Incomparable</h3>
                    <p className="text-muted-foreground">
                      La selección más amplia del mercado: pisos, revestimientos, deck, cercos y mucho más en un solo
                      lugar.
                    </p>
                  </div>
                </div>
              </div>

              <ConsultationModal
                trigger={
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Conoce más sobre nosotros
                  </Button>
                }
              />
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-primary/0 rounded-2xl blur-2xl" />
              <img
                src="/modern-showroom-interior-with-flooring-displays.jpg"
                alt="Showroom Melavini"
                className="relative rounded-2xl shadow-2xl w-full hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Intermedio 2 */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">¿Querés que te acompañemos en tu proyecto?</h3>
          <p className="mb-6 max-w-2xl mx-auto text-primary-foreground/90">
            Coordiná una reunión con nuestro equipo y llevate una propuesta completa sin costo.
          </p>
          <ConsultationModal
            trigger={
              <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
                Agendar Asesoría Gratuita
              </Button>
            }
          />
        </div>
      </section>

      {/* Catalogs Section - MEJORADO con Bento Grid */}
      <section id="productos" className="py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-4">
              Nuestros Productos
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Catálogos Completos</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Elegí una categoría para ver o descargar el catálogo en PDF
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {catalogs.map((catalog) => (
              <Card
                key={catalog.id}
                className="group overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border-2 hover:border-primary/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={catalog.image || "/placeholder.svg"}
                    alt={catalog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-2xl font-bold mb-1">{catalog.title}</h3>
                    <p className="text-white/80 text-sm">{catalog.description}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                      Descargar PDF
                    </Button>
                    {catalog.details && (
                      <ProductModal
                        product={catalog.details}
                        trigger={
                          <Button variant="outline" className="flex-1 text-primary hover:border-primary bg-transparent">
                            Ver Más <ArrowRight className="ml-2" size={16} />
                          </Button>
                        }
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Intermedio 3 */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Recibí un plan a la medida</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contanos qué espacio querés transformar y diseñamos la solución ideal con nuestros especialistas.
          </p>
          <ConsultationModal />
        </div>
      </section>

      {/* Reviews Section - Reseñas */}
      <section id="resenas" className="py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-4">
              Reseñas Profesionales
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Confianza construida proyecto a proyecto</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Arquitectos, diseñadores y desarrolladores eligen Melavini por la calidad de los materiales y la
              experiencia de acompañamiento de punta a punta.
            </p>
          </div>

          <Carousel className="relative" opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {reviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="h-full border-2 hover:border-primary/50 transition-colors shadow-lg">
                    <CardContent className="p-8 flex flex-col gap-6 h-full">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-14 w-14">
                          <AvatarImage src={review.avatar} alt={review.name} />
                          <AvatarFallback>
                            {review.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-lg font-semibold">{review.name}</p>
                          <p className="text-sm text-muted-foreground">{review.role}</p>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-base leading-relaxed">“{review.quote}”</p>

                      <div className="flex items-center gap-1 mt-auto">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            size={18}
                            className={index < review.rating ? "text-primary" : "text-muted-foreground/50"}
                            fill={index < review.rating ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      {/* CTA Intermedio 4 */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Hablemos de tu próximo ambiente</h3>
          <p className="mb-6 max-w-2xl mx-auto text-primary-foreground/90">
            Coordiná una asesoría virtual o presencial para conocer catálogos, muestras y costos en detalle.
          </p>
          <ConsultationModal
            trigger={
              <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
                Reservar asesoría gratuita
              </Button>
            }
          />
        </div>
      </section>

      {/* Location Section - MEJORADO */}
      <section id="locales" className="py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-4">
              Visítanos
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Showroom</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Te esperamos en nuestro local para asesorarte personalmente y que puedas ver todos nuestros productos.
            </p>
          </div>

          <Card className="max-w-5xl mx-auto overflow-hidden border-2 hover:border-primary/50 transition-colors">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-12 space-y-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2">Melavini La Plata</h3>
                  <p className="text-muted-foreground">Showroom principal con todos nuestros productos</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="text-primary" size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1">Dirección</p>
                      <p className="text-muted-foreground">Calle Ejemplo 1234, La Plata, Buenos Aires</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="text-primary" size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1">Teléfono & WhatsApp</p>
                      <p className="text-muted-foreground">+54 11 1234-5678</p>
                      <Button
                        variant="link"
                        className="p-0 h-auto text-primary hover:text-primary/80"
                        onClick={() => window.open("https://wa.me/5491112345678", "_blank")}
                      >
                        Enviar WhatsApp
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Home className="text-primary" size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1">Horarios</p>
                      <p className="text-muted-foreground">Lunes a Viernes: 9:00 - 18:00</p>
                      <p className="text-muted-foreground">Sábados: 9:00 - 13:00</p>
                      <p className="text-muted-foreground">Domingos: Cerrado</p>
                    </div>
                  </div>
                </div>

                <ConsultationModal
                  trigger={
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                      Agendar Visita al Showroom
                    </Button>
                  }
                />
              </div>

              <div className="relative h-96 md:h-auto">
                <iframe
                  title="Mapa La Plata Circunvalación"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-57.9618%2C-34.9417%2C-57.948%2C-34.9335&amp;layer=mapnik&amp;marker=-34.9375%2C-57.9549"
                  className="h-full w-full rounded-lg border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  className="absolute bottom-3 right-3 z-10 rounded-md bg-white/85 px-3 py-1 text-xs font-medium text-black shadow-sm transition-colors hover:bg-white"
                  href="https://www.openstreetmap.org/?mlat=-34.9375&amp;mlon=-57.9549#map=16/-34.9375/-57.9549"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver en OpenStreetMap
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">¿Listo para transformar tu espacio?</h2>
          <p className="text-xl mb-12 max-w-3xl mx-auto text-primary-foreground/90">
            Agenda tu asesoría gratuita hoy y descubrí todo lo que Melavini puede hacer por tu proyecto. Sin compromiso,
            con la mejor calidad.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <ConsultationModal
              trigger={
                <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform text-lg px-8">
                  Agendar Asesoría Gratuita
                </Button>
              }
            />
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 bg-transparent"
              onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Catálogos
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

