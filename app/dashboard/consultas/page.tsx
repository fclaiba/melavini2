"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { NewConsultationDialog } from "@/components/dashboard/new-consultation-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import type { Consultation } from "@/types/consultation"
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Contact,
  Filter,
  Loader2,
  RefreshCw,
  Search,
  UserCog,
} from "lucide-react"

type Filters = {
  search: string
  status: string
  priority: string
  assignedTo: string
}

const STATUS_LABELS: Record<Consultation["status"], string> = {
  nuevo: "Nuevo",
  contactado: "Contactado",
  en_proceso: "En seguimiento",
  agendado: "Agendado",
  cerrado: "Cerrado",
}

const STATUS_STYLES: Record<Consultation["status"], string> = {
  nuevo: "bg-blue-100 text-blue-800",
  contactado: "bg-amber-100 text-amber-800",
  en_proceso: "bg-violet-100 text-violet-800",
  agendado: "bg-emerald-100 text-emerald-800",
  cerrado: "bg-slate-200 text-slate-800",
}

const PRIORITY_LABELS: Record<Consultation["priority"], string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
}

const PRIORITY_STYLES: Record<Consultation["priority"], string> = {
  alta: "bg-red-100 text-red-700",
  media: "bg-amber-100 text-amber-700",
  baja: "bg-slate-100 text-slate-600",
}

const TEAM_SUGGESTIONS = ["Sin asignar", "Lucía Fernández", "Federico Guzmán", "Carlos Medina", "Equipo Comercial"]

const STATUS_OPTIONS = [
  { value: "todos", label: "Estado (todos)" },
  { value: "nuevo", label: "Nuevo" },
  { value: "contactado", label: "Contactado" },
  { value: "en_proceso", label: "En seguimiento" },
  { value: "agendado", label: "Agendado" },
  { value: "cerrado", label: "Cerrado" },
]

const PRIORITY_OPTIONS = [
  { value: "todos", label: "Prioridad (todas)" },
  { value: "alta", label: "Alta" },
  { value: "media", label: "Media" },
  { value: "baja", label: "Baja" },
]

function formatDateTime(value?: string | null) {
  if (!value) return "—"
  const formatter = new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  })
  return formatter.format(new Date(value))
}

function formatRelative(value?: string | null) {
  if (!value) return "Sin seguimiento"

  const date = new Date(value)
  const diffMs = date.getTime() - Date.now()
  const diffMinutes = Math.round(diffMs / (1000 * 60))
  const rtf = new Intl.RelativeTimeFormat("es", { numeric: "auto" })

  if (Math.abs(diffMinutes) < 60) {
    return rtf.format(diffMinutes, "minute")
  }

  const diffHours = Math.round(diffMinutes / 60)
  if (Math.abs(diffHours) < 24) {
    return rtf.format(diffHours, "hour")
  }

  const diffDays = Math.round(diffHours / 24)
  return rtf.format(diffDays, "day")
}

function toDateTimeLocalInput(value?: string | null) {
  if (!value) return ""
  const date = new Date(value)
  const pad = (num: number) => num.toString().padStart(2, "0")
  const year = date.getFullYear()
  const month = pad(date.getMonth() + 1)
  const day = pad(date.getDate())
  const hours = pad(date.getHours())
  const minutes = pad(date.getMinutes())
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export default function ConsultationsDashboardPage() {
  const { toast } = useToast()
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<Filters>({
    search: "",
    status: "todos",
    priority: "todos",
    assignedTo: "todos",
  })
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [detailForm, setDetailForm] = useState({
    status: "nuevo",
    priority: "media",
    assignedTo: "Sin asignar",
    followUpDate: "",
    tags: "",
    note: "",
  })
  const [detailSaving, setDetailSaving] = useState(false)

  const selectedConsultation = useMemo(
    () => consultations.find((consultation) => consultation.id === selectedId) ?? null,
    [consultations, selectedId],
  )

  const fetchConsultations = useCallback(async () => {
    setError(null)
    try {
      const response = await fetch("/api/consultations", { cache: "no-store" })
      if (!response.ok) {
        throw new Error("No se pudieron cargar las consultas.")
      }
      const payload = (await response.json()) as { data: Consultation[] }
      setConsultations(payload.data ?? [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error inesperado.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchConsultations()
  }, [fetchConsultations])

  useEffect(() => {
    if (!selectedConsultation) {
      return
    }

    setDetailForm({
      status: selectedConsultation.status,
      priority: selectedConsultation.priority,
      assignedTo: selectedConsultation.assignedTo || "Sin asignar",
      followUpDate: toDateTimeLocalInput(selectedConsultation.followUpDate),
      tags: selectedConsultation.tags.join(", "),
      note: "",
    })
  }, [selectedConsultation])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchConsultations()
  }

  const handleConsultationCreated = useCallback((consultation: Consultation) => {
    setConsultations((prev) => {
      const exists = prev.some((item) => item.id === consultation.id)
      if (exists) {
        return prev.map((item) => (item.id === consultation.id ? consultation : item))
      }
      return [consultation, ...prev]
    })
    setSelectedId(consultation.id)
    setIsDetailOpen(true)
  }, [])

  const filteredConsultations = useMemo(() => {
    return consultations.filter((consultation) => {
      const matchesSearch =
        filters.search.trim().length === 0 ||
        [consultation.name, consultation.email, consultation.phone, consultation.message, consultation.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(filters.search.toLowerCase())

      const matchesStatus = filters.status === "todos" || consultation.status === filters.status
      const matchesPriority = filters.priority === "todos" || consultation.priority === filters.priority
      const matchesAssigned =
        filters.assignedTo === "todos" ||
        (filters.assignedTo === "Sin asignar"
          ? consultation.assignedTo === "" || consultation.assignedTo === "Sin asignar"
          : consultation.assignedTo === filters.assignedTo)

      return matchesSearch && matchesStatus && matchesPriority && matchesAssigned
    })
  }, [consultations, filters])

  const summary = useMemo(() => {
    const total = consultations.length
    const nuevo = consultations.filter((item) => item.status === "nuevo").length
    const seguimiento = consultations.filter(
      (item) => item.status === "contactado" || item.status === "en_proceso",
    ).length
    const agendado = consultations.filter((item) => item.status === "agendado").length
    const cerrado = consultations.filter((item) => item.status === "cerrado").length
    const proximos = consultations
      .filter((item) => item.followUpDate)
      .sort(
        (a, b) =>
          new Date(a.followUpDate ?? "").getTime() - new Date(b.followUpDate ?? "").getTime(),
      )
      .slice(0, 3)

    const altaPrioridad = consultations.filter(
      (item) => item.priority === "alta" && item.status !== "cerrado",
    ).length

    return {
      total,
      nuevo,
      seguimiento,
      agendado,
      cerrado,
      proximos,
      altaPrioridad,
    }
  }, [consultations])

  const handleRowClick = (id: string) => {
    setSelectedId(id)
    setIsDetailOpen(true)
  }

  const handleDetailSave = async () => {
    if (!selectedConsultation) return

    setDetailSaving(true)
    try {
      const payload = {
        status: detailForm.status,
        priority: detailForm.priority,
        assignedTo: detailForm.assignedTo || "Sin asignar",
        followUpDate: detailForm.followUpDate ? new Date(detailForm.followUpDate).toISOString() : null,
        tags: parseTags(detailForm.tags),
        note: detailForm.note.trim() || undefined,
        updatedBy: "Dashboard interno",
      }

      const response = await fetch(`/api/consultations/${selectedConsultation.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error("No se pudo actualizar la consulta.")
      }

      const data = (await response.json()) as { data: Consultation }
      setConsultations((prev) =>
        prev.map((consultation) => (consultation.id === data.data.id ? data.data : consultation)),
      )
      toast({
        title: "Cambios guardados",
        description: "La información de la consulta fue actualizada correctamente.",
      })
      setDetailForm((prev) => ({ ...prev, note: "" }))
    } catch (err) {
      toast({
        title: "No se guardaron los cambios",
        description: err instanceof Error ? err.message : "Intentá nuevamente más tarde.",
      })
    } finally {
      setDetailSaving(false)
    }
  }

  const assignedOptions = useMemo(() => {
    const dynamic = Array.from(new Set(consultations.map((item) => item.assignedTo).filter(Boolean)))
    const merged = Array.from(new Set([...TEAM_SUGGESTIONS, ...dynamic]))
    return merged
  }, [consultations])

  const emptyState = !loading && filteredConsultations.length === 0

  return (
    <>
      <section className="grid gap-5 lg:grid-cols-4">
        <Card className="border border-primary/10 bg-white shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Nuevas
              <Contact className="h-4 w-4 text-primary/70" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{summary.nuevo}</p>
            <p className="text-xs text-muted-foreground">Pendientes de primer contacto</p>
          </CardContent>
        </Card>
        <Card className="border border-primary/10 bg-white shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              En seguimiento
              <Clock className="h-4 w-4 text-primary/70" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{summary.seguimiento}</p>
            <p className="text-xs text-muted-foreground">Contactado o en proceso activo</p>
          </CardContent>
        </Card>
        <Card className="border border-primary/10 bg-white shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Próximas visitas
              <CalendarDays className="h-4 w-4 text-primary/70" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{summary.agendado}</p>
            <p className="text-xs text-muted-foreground">Agendadas con fecha confirmada</p>
          </CardContent>
        </Card>
        <Card className="border border-primary/10 bg-white shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Cerradas
              <CheckCircle2 className="h-4 w-4 text-primary/70" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{summary.cerrado}</p>
            <p className="text-xs text-muted-foreground">Consultas ganadas o finalizadas</p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <Filter className="h-4 w-4 text-slate-400" />
              Filtros y búsqueda
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <div className="relative grow basis-60">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Buscar por cliente, email, teléfono o etiqueta..."
                value={filters.search}
                onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
                className="pl-9 bg-white"
              />
            </div>
            <Select
              value={filters.status}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
            >
              <SelectTrigger className="basis-52 bg-white">
                <SelectValue placeholder="Estado (todos)" />
              </SelectTrigger>
              <SelectContent className="bg-white text-black">
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={filters.priority}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, priority: value }))}
            >
              <SelectTrigger className="basis-48 bg-white">
                <SelectValue placeholder="Prioridad (todas)" />
              </SelectTrigger>
              <SelectContent className="bg-white text-black">
                {PRIORITY_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={filters.assignedTo}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, assignedTo: value }))}
            >
              <SelectTrigger className="basis-56 bg-white">
                <SelectValue placeholder="Responsable (todos)" />
              </SelectTrigger>
              <SelectContent className="bg-white text-black">
                <SelectItem value="todos">Responsable (todos)</SelectItem>
                {assignedOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option || "Sin asignar"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={handleRefresh}
              disabled={refreshing}
              className="basis-36 border-slate-300"
            >
              {refreshing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              <span className="ml-2">Actualizar</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                setFilters({
                  search: "",
                  status: "todos",
                  priority: "todos",
                  assignedTo: "todos",
                })
              }
              className="basis-28 text-slate-500 hover:text-slate-700"
            >
              Limpiar
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              Alertas prioritarias
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {summary.altaPrioridad > 0 ? (
                <p>
                  Hay <strong>{summary.altaPrioridad}</strong> consultas de prioridad alta activas. Revisá los
                  seguimientos programados.
                </p>
              ) : (
                <p>No hay consultas de prioridad alta pendientes.</p>
              )}
            </div>
            {summary.proximos.length > 0 ? (
              <div className="space-y-2">
                {summary.proximos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm"
                  >
                    <div>
                      <p className="font-medium text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.projectType || "Proyecto sin clasificar"}</p>
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <p>{formatDateTime(item.followUpDate)}</p>
                      <p className="italic text-slate-400">{formatRelative(item.followUpDate)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-500">
                No hay seguimientos próximos programados.
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="mt-6">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0 border-b border-slate-200 pb-4 sm:flex-nowrap">
            <div>
              <p className="text-sm font-medium text-slate-500">Listado de consultas</p>
              <CardTitle className="text-xl font-semibold text-slate-900">
                {filteredConsultations.length} registros
              </CardTitle>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-slate-900 text-white">{summary.total} totales</Badge>
              <NewConsultationDialog
                onCreated={handleConsultationCreated}
                assignedSuggestions={assignedOptions}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
                <span className="ml-2 text-sm text-slate-500">Cargando consultas...</span>
              </div>
            ) : emptyState ? (
              <div className="flex flex-col items-center justify-center space-y-3 py-16 text-center text-slate-500">
                <Search className="h-6 w-6 text-slate-400" />
                <p className="text-sm">No se encontraron consultas con los filtros seleccionados.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setFilters({
                      search: "",
                      status: "todos",
                      priority: "todos",
                      assignedTo: "todos",
                    })
                  }
                >
                  Restablecer filtros
                </Button>
              </div>
            ) : (
              <Table className="[&_thead]:bg-slate-50">
                <TableHeader>
                  <TableRow className="border-slate-200">
                    <TableHead>Cliente</TableHead>
                    <TableHead>Canal</TableHead>
                    <TableHead>Proyecto</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Prioridad</TableHead>
                    <TableHead>Responsable</TableHead>
                    <TableHead>Seguimiento</TableHead>
                    <TableHead>Actualizado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredConsultations.map((consultation) => (
                    <TableRow
                      key={consultation.id}
                      className="cursor-pointer border-slate-200"
                      onClick={() => handleRowClick(consultation.id)}
                    >
                      <TableCell>
                        <div>
                          <p className="font-medium text-slate-900">{consultation.name}</p>
                          <p className="text-xs text-slate-500">{consultation.email}</p>
                          <p className="text-xs text-slate-400">{consultation.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-slate-100 text-slate-700 capitalize">{consultation.channel}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-[220px]">
                          <p className="text-sm text-slate-800">{consultation.projectType || "Sin definir"}</p>
                          <p className="truncate text-xs text-slate-400">{consultation.message}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={STATUS_STYLES[consultation.status]}>{STATUS_LABELS[consultation.status]}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={PRIORITY_STYLES[consultation.priority]}>
                          {PRIORITY_LABELS[consultation.priority]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-slate-800">
                          {consultation.assignedTo && consultation.assignedTo !== "Sin asignar"
                            ? consultation.assignedTo
                            : "Sin asignar"}
                        </p>
                        {consultation.tags.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {consultation.tags.slice(0, 2).map((tag) => (
                              <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
                                #{tag}
                              </span>
                            ))}
                            {consultation.tags.length > 2 && (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
                                +{consultation.tags.length - 2}
                              </span>
                            )}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-slate-700">{formatRelative(consultation.followUpDate)}</div>
                        <div className="text-xs text-slate-400">{formatDateTime(consultation.followUpDate)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-slate-700">{formatRelative(consultation.updatedAt)}</div>
                        <div className="text-xs text-slate-400">{formatDateTime(consultation.updatedAt)}</div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary"
                          onClick={(event) => {
                            event.stopPropagation()
                            handleRowClick(consultation.id)
                          }}
                        >
                          Ver detalle
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            {error && (
              <div className="border-t border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
                {error}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <Sheet
        open={isDetailOpen && Boolean(selectedConsultation)}
        onOpenChange={(open) => {
          setIsDetailOpen(open)
          if (!open) {
            setSelectedId(null)
          }
        }}
      >
        <SheetContent side="right" className="bg-white text-slate-900 sm:max-w-xl">
          {selectedConsultation && (
            <>
              <SheetHeader className="space-y-2 border-b border-slate-200 pb-4">
                <SheetTitle className="text-2xl font-semibold">{selectedConsultation.name}</SheetTitle>
                <SheetDescription className="text-sm text-slate-500">
                  {selectedConsultation.email} · {selectedConsultation.phone}
                </SheetDescription>
                <div className="flex items-center gap-2">
                  <Badge className={STATUS_STYLES[selectedConsultation.status]}>
                    {STATUS_LABELS[selectedConsultation.status]}
                  </Badge>
                  <Badge className={PRIORITY_STYLES[selectedConsultation.priority]}>
                    {PRIORITY_LABELS[selectedConsultation.priority]}
                  </Badge>
                </div>
              </SheetHeader>

              <div className="space-y-6 overflow-y-auto py-6 pr-4 text-sm">
                <section className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-sm font-semibold text-slate-800">Descripción del proyecto</h3>
                  <p className="text-slate-600">{selectedConsultation.message}</p>
                  <div className="grid grid-cols-2 gap-3 text-xs text-slate-500">
                    <div>
                      <span className="font-medium text-slate-600">Canal:</span>{" "}
                      <Badge className="bg-slate-200 text-slate-700">{selectedConsultation.channel}</Badge>
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Proyecto:</span>{" "}
                      {selectedConsultation.projectType || "Sin definir"}
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Origen:</span>{" "}
                      {selectedConsultation.source || "No indicado"}
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Creado:</span>{" "}
                      {formatDateTime(selectedConsultation.createdAt)}
                    </div>
                  </div>
                </section>

                <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-800">Gestión y seguimiento</h3>
                  <div className="grid gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Estado</Label>
                      <Select
                        value={detailForm.status}
                        onValueChange={(value) => setDetailForm((prev) => ({ ...prev, status: value }))}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white text-black">
                          {STATUS_OPTIONS.filter((option) => option.value !== "todos").map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Prioridad</Label>
                      <Select
                        value={detailForm.priority}
                        onValueChange={(value) => setDetailForm((prev) => ({ ...prev, priority: value }))}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white text-black">
                          {PRIORITY_OPTIONS.filter((option) => option.value !== "todos").map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Responsable</Label>
                      <Select
                        value={detailForm.assignedTo}
                        onValueChange={(value) => setDetailForm((prev) => ({ ...prev, assignedTo: value }))}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white text-black">
                          {assignedOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option || "Sin asignar"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Seguimiento</Label>
                      <Input
                        type="datetime-local"
                        value={detailForm.followUpDate}
                        onChange={(event) =>
                          setDetailForm((prev) => ({ ...prev, followUpDate: event.target.value }))
                        }
                        className="bg-white"
                      />
                      <p className="text-xs text-slate-400">
                        Última actualización: {formatDateTime(selectedConsultation.updatedAt)}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Etiquetas</Label>
                      <Input
                        value={detailForm.tags}
                        onChange={(event) => setDetailForm((prev) => ({ ...prev, tags: event.target.value }))}
                        placeholder="vinilico, residencial, showroom..."
                        className="bg-white"
                      />
                      <p className="text-xs text-slate-400">Separá cada etiqueta con una coma.</p>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-slate-600">Agregar nota</Label>
                      <Textarea
                        value={detailForm.note}
                        onChange={(event) => setDetailForm((prev) => ({ ...prev, note: event.target.value }))}
                        placeholder="Detalle el próximo paso o comentario interno..."
                        className="min-h-[110px] bg-white"
                      />
                    </div>
                  </div>
                </section>

                <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <UserCog className="h-4 w-4 text-slate-400" />
                    <h3 className="text-sm font-semibold text-slate-800">Historial</h3>
                  </div>
                  <div className="space-y-3">
                    {selectedConsultation.history.map((entry) => (
                      <div key={entry.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{formatDateTime(entry.at)}</span>
                          <span>{entry.by}</span>
                        </div>
                        <p className="mt-1 text-sm text-slate-700">{entry.note}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <SheetFooter className="border-t border-slate-200 bg-slate-50 px-4 py-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">Los cambios se sincronizan con el equipo comercial.</p>
                  <Button onClick={handleDetailSave} disabled={detailSaving}>
                    {detailSaving ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Guardando...
                      </span>
                    ) : (
                      "Guardar cambios"
                    )}
                  </Button>
                </div>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}

