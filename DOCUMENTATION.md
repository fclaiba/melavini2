# Melavini – Documentación Funcional

## 1. Introducción
- **Propósito:** Centralizar el entendimiento actual del sitio Melavini, describiendo su arquitectura, comportamiento y puntos pendientes.
- **Alcance:** Este documento abarca la versión presente del landing corporativo construido con Next.js. No incluye funcionalidades de backend ni integraciones aún no implementadas.

## 2. Stack Tecnológico
- Next.js 16 (App Router) con compatibilidad RSC.
- React 19 en modo cliente para la página principal.
- Tailwind CSS 4 + `tw-animate-css` para estilos.
- Radix UI + componentes Shadcn (`components/ui`) como base de la biblioteca de UI.
- Lucide para iconografía y Embla/Recharts incluidos pero no utilizados actualmente.

## 3. Estructura de Proyecto
- `app/`
  - `layout.tsx`: Define metadatos, fuentes (Geist) y aplica estilos globales.
  - `page.tsx`: Única pantalla pública del sitio; renderiza todo el flujo del landing.
- `components/`
  - `navbar.tsx`, `footer.tsx`: Layout superior/inferior con navegación y CTA.
  - `consultation-modal.tsx`: Formulario modal reutilizable para agendar asesorías.
  - `product-modal.tsx`: Modal informativo preparado para catálogos (no se usa aún).
  - `theme-provider.tsx`: Adaptador de `next-themes`.
- `components/ui/`: Biblioteca reutilizable (botones, tarjetas, diálogos, formularios, etc.).
- `hooks/`: Hooks custom exportados vía alias (`use-toast`, `use-mobile`).
- `lib/utils.ts`: Utilidades generales (`cn`).
- `public/`: Activos estáticos e imágenes del catálogo.
- Configuración: `next.config.mjs`, `tsconfig.json`, `package.json`, `components.json`, `pnpm` configs.

## 4. Funcionalidades Principales
### 4.1 Página de inicio (`app/page.tsx`)
- **Hero & CTA inicial:** Presentación con botón “Agendar Asesoría” (abre `ConsultationModal`) y scroll a “Productos”.
- **Catálogos:** Grilla estática alimentada por un arreglo local `catalogs`; los botones “Descargar PDF” y “Ver Más” están preparados para futuras integraciones.
- **Bloques de confianza y estadísticas:** Elementos visuales que refuerzan la reputación de la marca.
- **Sección “Quiénes Somos” y “Proceso Profesional”:** Destacan propuestas de valor y etapas de instalación.
- **Ubicación y contacto:** Tarjeta con dirección, horarios y acceso directo a WhatsApp/llamadas.
- **CTAs repetidos:** Múltiples invocaciones al modal de asesoría en todo el recorrido.
- **Footer:** Newsletter (hoy solo registra en consola), redes sociales y accesos rápidos.

### 4.2 Navegación y Layout
- `Navbar`: Barra sticky que cambia estilo al hacer scroll, controla menú móvil y anclas mediante `scrollIntoView`.
- `Footer`: Repite acciones de navegación y canales de contacto.
- `ConsultationModal`: Controla estado interno de envío; resetea el formulario y muestra feedback visual (sin persistencia en backend).

### 4.3 UI y Estado Compartido
- `hooks/use-toast` + `components/ui/toaster`: Listos para notificaciones, aunque ningún flujo actual los dispara.
- `hooks/use-mobile`: Helper para detectar viewport móvil, disponible para futuras adaptaciones.

## 5. Flujo de Usuario (Narrativo)
1. **Visita `/`** ⇒ `RootLayout` aplica estilos, fuentes y metadatos.
2. **Render de `HomePage`**:
   - Navbar disponible con enlaces a secciones ancladas.
   - Usuario consume secciones en orden: Hero → CTA → Catálogos → Confianza → Quiénes Somos → Proceso → Ubicación → CTA final.
3. **Interacciones clave**:
   - Clic en cualquier CTA abre `ConsultationModal`.
   - Envío del formulario ⇒ muestra mensaje de éxito; no persiste datos.
   - Links de contacto (WhatsApp/llamadas) abren recursos externos.
4. **Footer**: ofrece newsletter y navegación secundaria antes de cerrar la visita.

```
[Landing Root]
  ├─ Navbar (stickiness + CTA modal)
  ├─ Hero (CTA modal + scroll a catálogos)
  ├─ CTA bloques intermedios (modal reutilizado)
  ├─ Catálogos (botones listos para descarga/preview)
  ├─ Social proof y proceso de instalación
  ├─ Ubicación + contacto interactivo
  └─ Footer (newsletter + enlaces)
```

## 6. Análisis Funcional
### 6.1 Objetivos de negocio
- Captar leads para asesoría gratuita a través del modal.
- Mostrar catálogo de productos y diferenciales de la marca.
- Facilitar el contacto directo (WhatsApp, teléfono, visita al showroom).

### 6.2 Actores
- **Visitante web:** Usuario final que navega el landing y solicita asesoría.
- **Equipo comercial:** Recibiría (en futuras iteraciones) los leads captados para gestionar ventas.

### 6.3 Requerimientos funcionales actuales
1. Mostrar información de la empresa y sus líneas de productos.
2. Permitir apertura del formulario de asesoría desde múltiples puntos.
3. Validar campos obligatorios del formulario en el cliente y mostrar feedback visual.
4. Ofrecer accesos rápidos a medios de contacto (teléfono, WhatsApp, dirección, redes).
5. Mantener navegación fluida entre secciones con anclas y scroll suave.

### 6.4 Requerimientos pendientes o futuros
1. Persistir envíos del formulario hacia un backend (API propia, CRM, email).
2. Integrar descargas reales de catálogos y fichas técnicas.
3. Añadir analytics/eventos para medir conversiones.
4. Utilizar el sistema de notificaciones (`use-toast`) para confirmar acciones (newsletter, descargas).
5. Internacionalización o versiones multilenguaje si se requiere.

### 6.5 Requerimientos no funcionales observados
- **Rendimiento:** Uso de imágenes sin optimización (configurada opción `unoptimized`); evaluar optimizar en producción.
- **Accesibilidad:** Componentes Radix proveen accesibilidad base; restan ajustes manuales (etiquetas, foco).
- **Mantenibilidad:** Uso de componentes reutilizables y alias (`@/`) simplifica escalado del front-end.
- **UX:** Repetición de CTAs mejora chances de conversión; falta persistencia de datos para cerrar ciclo.

## 7. Dependencias y Configuraciones
- Alias definidos en `components.json` y `tsconfig.json` permiten importaciones tipo `@/components`.
- `next.config.mjs` ignora errores de TypeScript y evita optimización de imágenes (útil en prototipo, ajustar para producción).
- `package.json` contiene librerías adicionales (Embla, Recharts) listas para ser consumidas si se agregan nuevas secciones.

## 8. Recomendaciones y Próximos Pasos
1. Implementar endpoint/API para recibir solicitudes del `ConsultationModal` (correo, CRM o Notion).
2. Conectar botones de catálogo a archivos reales o vistas detalladas usando `ProductModal`.
3. Activar `Toaster` y lógica de feedback en newsletter/descargas.
4. Revisar estrategia de imágenes: habilitar optimización de Next o servir versiones comprimidas.
5. Documentar procesos de despliegue (Vercel u otros) y agregar scripts para husos horarios/regionalización.

## 9. Organización por Reglamento, Módulos y Componentes
### 9.1 Reglamentos operativos
- **Estándares de UI:** Mantener fondos claros con texto/iconografía negra o contrastada según guía corporativa; seguir tokens definidos en `app/globals.css`.
- **Patrones de código:** Priorizar componentes cliente (`"use client"`) solo cuando exista interacción; usar alias `@/` para imports; aplicar `cn` para composición de clases.
- **Convenciones de diseño:** Respetar la estructura de secciones del landing (hero → confianza → catálogo → CTA); duplicar CTA de “Asesoría” en cada bloque estratégico.
- **Buenas prácticas de contenido:** Reutilizar `ConsultationModal` para cualquier captación y centralizar futuras integraciones con backend en ese componente.
- **Gestión de assets:** Servir imágenes desde `public/`, asegurando nombres descriptivos y optimización previa si se habilita `next/image`.

### 9.2 Módulos funcionales
- **Landing principal (`app/page.tsx`):** Orquesta la experiencia completa del usuario; cada sección está encapsulada dentro de bloques utilitarios (cards, grids).
- **Layout y metadatos (`app/layout.tsx`):** Se responsabiliza de fuentes, temas y SEO base.
- **Biblioteca UI (`components/ui`):** Conjunto de componentes Radix adaptados; forman la base visual de todos los módulos.
- **Secciones estructurales (`components/navbar`, `components/footer`):** Aseguran navegación y persistencia de CTAs en toda la página.
- **Modalidad de captación (`components/consultation-modal`):** Punto único de interacción con formularios de asesoría.
- **Herramientas de estado (`hooks/use-toast`, `hooks/use-mobile`):** Proveen utilidades transversales para feedback y adaptabilidad responsive.
- **Assets y branding (`public/`, `app/globals.css`):** Centralizan recursos gráficos, tipografías y tokens de color para mantener coherencia.

### 9.3 Componentes internos clave
- **Navbar:** Gestiona sticky behavior, menú hamburguesa y scroll suave hacia anclas.
- **ConsultationModal:** Maneja el ciclo completo del formulario (validación requerida, feedback visual, reseteo).
- **Footer:** Ofrece newsletter, enlaces institucionales y accesos a redes/WhatsApp.
- **ProductModal:** Plantilla disponible para ampliar detalle de catálogos (estructura de features, specs, colores).
- **UI primitives:** `Button`, `Card`, `Dialog`, `Toast`, entre otros, usados para mantener consistencia y accesibilidad.
- **Hooks auxiliares:** `useIsMobile` para detectar breakpoints, `useToast` para colas de notificaciones reutilizables.
- **Utilidades (`lib/utils.ts`):** `cn` como helper para manejo de clases Tailwind en todo el proyecto.

## 10. Plan de Desarrollo por Sprints
El roadmap se alinea con los reglamentos operativos (estándares de UI, reutilización de componentes, centralización de captación y gestión de assets) y prioriza primero entregables de front-end para consolidar la experiencia visual antes de habilitar servicios backend.

### 10.1 Sprints Front-End
**Sprint F1 – Consolidación de Landing (2 semanas)**
- Auditar y refinar secciones existentes respetando tokens de `app/globals.css`.
- Activar `Toaster` para feedback en newsletter y futuras interacciones.
- Documentar patrones de UI reutilizables en `components/ui`.

**Sprint F2 – Interacciones Avanzadas (2 semanas)**
- Integrar `ProductModal` con la grilla de catálogos, reutilizando componentes Shadcn.
- Implementar manejo de estado para descargas (placeholder con toasts).
- Ajustar responsividad con `useIsMobile` y pruebas en navegadores clave.

**Sprint F3 – Optimización Visual y Accesibilidad (1-2 semanas)**
- Revisar contraste de acuerdo al reglamento y patrones corporativos.
- Incorporar `next/image` u optimización manual de assets en `public/`.
- Añadir mejoras de accesibilidad (focus states, ARIA) en Navbar/Footer/Modal.

### 10.2 Sprints Back-End
**Sprint B1 – Captación de Leads (2 semanas)**
- Diseñar API (Next Route Handler) que persista envíos del `ConsultationModal`.
- Integrar validaciones server-side y notificaciones internas (email/CRM).
- Registrar eventos básicos de conversión (Web Analytics).

**Sprint B2 – Gestión de Catálogos (2 semanas)**
- Habilitar endpoints para servir PDFs y fichas técnicas desde almacenamiento seguro.
- Registrar métricas de descarga (conexión a analytics / logs).
- Preparar estructura para múltiples locales o catálogos (eventual CMS).

**Sprint B3 – Plataforma de Contenido (3 semanas)**
- Evaluar adopción de CMS headless para gestionar copys, productos e imágenes.
- Sincronizar contenido con la UI usando técnicas ISR/SSG de Next.
- Implementar autenticación básica para panel interno si se requiere.

---

Este documento debe actualizarse conforme se incorporen nuevas secciones, flujos o integraciones backend. Mantenerlo sincronizado con la estructura real del repositorio permitirá onboarding rápido y claridad para equipos de diseño, desarrollo y negocio.

