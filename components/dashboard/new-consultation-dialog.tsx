"use client"

import { useMemo, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import type { Consultation, ConsultationPriority } from "@/types/consultation"
import { Loader2, Plus } from "lucide-react"

const CHANNEL_OPTIONS = [
  { value: "web", label: "Sitio web" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "referido", label: "Referido" },
  { value: "showroom", label: "Showroom" },
]

const PRIORITY_OPTIONS: ConsultationPriority[] = ["alta", "media", "baja"]

type FormState = {
  name: string
  email: string
  phone: string
  message: string
  company: string
  projectType: string
  channel: string
  source: string
  priority: ConsultationPriority
  assignedTo: string
  followUpDate: string
  tags: string
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  company: "",
  projectType: "",
  channel: "web",
  source: "",
  priority: "media",
  assignedTo: "Sin asignar",
  followUpDate: "",
  tags: "",
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

type NewConsultationDialogProps = {
  onCreated: (consultation: Consultation) => void
  assignedSuggestions: string[]
}

export function NewConsultationDialog({ onCreated, assignedSuggestions }: NewConsultationDialogProps) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  const normalizedSuggestions = useMemo(() => {
    const defaults = ["Sin asignar", "Equipo Comercial"]
    const dynamic = Array.from(new Set([...defaults, ...assignedSuggestions])).filter(Boolean)
    return dynamic
  }, [assignedSuggestions])

  const resetForm = () => {
    setForm(INITIAL_FORM)
  }

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      resetForm()
    }
    setOpen(next)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        company: form.company.trim() || undefined,
        projectType: form.projectType.trim() || undefined,
        channel: form.channel,
        source: form.source.trim() || undefined,
        priority: form.priority,
        assignedTo: form.assignedTo.trim() || "Sin asignar",
        followUpDate: form.followUpDate ? new Date(form.followUpDate).toISOString() : null,
        tags: parseTags(form.tags),
      }

      if (!payload.name || !payload.email || !payload.phone || !payload.message) {
        throw new Error("Completá nombre, email, teléfono y mensaje.")
      }

      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => ({}))) as { error?: string }
        throw new Error(errorPayload.error ?? "No se pudo crear la consulta.")
      }

      const data = (await response.json()) as { data: Consultation }
      onCreated(data.data)
      toast({
        title: "Consulta registrada",
        description: "Se agregó la consulta al tablero.",
      })
      setOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "No se pudo registrar",
        description: error instanceof Error ? error.message : "Intentá nuevamente en unos minutos.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Nueva consulta
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-foreground sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">Registrar nueva consulta</DialogTitle>
          <DialogDescription>
            Cargá consultas recibidas por teléfono, showroom u otros canales para mantener al equipo alineado.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-name">Nombre completo *</Label>
              <Input
                id="new-name"
                required
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="Ej: Ana García"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-email">Email *</Label>
              <Input
                id="new-email"
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="ana@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-phone">Teléfono *</Label>
              <Input
                id="new-phone"
                required
                value={form.phone}
                onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                placeholder="+54 9 11 ..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-company">Empresa</Label>
              <Input
                id="new-company"
                value={form.company}
                onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
                placeholder="Opcional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-projectType">Tipo de proyecto</Label>
              <Input
                id="new-projectType"
                value={form.projectType}
                onChange={(event) => setForm((prev) => ({ ...prev, projectType: event.target.value }))}
                placeholder="Residencial, Comercial..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-source">Origen</Label>
              <Input
                id="new-source"
                value={form.source}
                onChange={(event) => setForm((prev) => ({ ...prev, source: event.target.value }))}
                placeholder="Ej: Llamada entrante, Feria sectorial..."
              />
            </div>
            <div className="space-y-2">
              <Label>Canal</Label>
              <Select
                value={form.channel}
                onValueChange={(value) => setForm((prev) => ({ ...prev, channel: value }))}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white text-foreground">
                  {CHANNEL_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Prioridad</Label>
              <Select
                value={form.priority}
                onValueChange={(value) => setForm((prev) => ({ ...prev, priority: value as ConsultationPriority }))}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white text-foreground">
                  {PRIORITY_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-assigned">Responsable</Label>
              <Input
                id="new-assigned"
                value={form.assignedTo}
                onChange={(event) => setForm((prev) => ({ ...prev, assignedTo: event.target.value }))}
                placeholder="Sin asignar"
              />
              {normalizedSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {normalizedSuggestions.map((suggestion) => (
                    <Button
                      key={suggestion}
                      type="button"
                      variant={form.assignedTo === suggestion ? "default" : "outline"}
                      className="h-7 rounded-full px-3 text-xs"
                      onClick={() => setForm((prev) => ({ ...prev, assignedTo: suggestion }))}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-followUp">Seguimiento</Label>
              <Input
                id="new-followUp"
                type="datetime-local"
                value={form.followUpDate}
                onChange={(event) => setForm((prev) => ({ ...prev, followUpDate: event.target.value }))}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="new-tags">Etiquetas</Label>
              <Input
                id="new-tags"
                value={form.tags}
                onChange={(event) => setForm((prev) => ({ ...prev, tags: event.target.value }))}
                placeholder="vinilico, residencial, showroom..."
              />
              <p className="text-xs text-muted-foreground">Separá cada etiqueta con una coma.</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-message">Detalle del proyecto *</Label>
            <Textarea
              id="new-message"
              required
              value={form.message}
              onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              rows={4}
              placeholder="Descripción breve de la necesidad, metros estimados, etc."
            />
          </div>

          <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Los registros se guardan en el archivo interno y actualizan la vista de consultas.
            </p>
            <Button type="submit" className="min-w-[180px]" disabled={submitting}>
              {submitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Guardando...
                </span>
              ) : (
                "Guardar consulta"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


