import type { ReactNode } from "react"

import { OverviewQuickActions } from "@/components/dashboard/overview-quick-actions"
import { PipelineChart } from "@/components/dashboard/pipeline-chart"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Consultation, ConsultationHistoryEntry } from "@/types/consultation"
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Compass,
  Flame,
  Users,
} from "lucide-react"

type DashboardOverviewProps = {
  consultations: Consultation[]
}

const STATUS_DETAILS: Record<
  Consultation["status"],
  { label: string; color: string }
> = {
  nuevo: { label: "Nuevo", color: "#2563eb" },
  contactado: { label: "Contactado", color: "#f97316" },
  en_proceso: { label: "En seguimiento", color: "#8b5cf6" },
  agendado: { label: "Agendado", color: "#10b981" },
  cerrado: { label: "Cerrado", color: "#64748b" },
}

const PRIORITY_DETAILS = {
  alta: { label: "Alta", color: "#ef4444" },
  media: { label: "Media", color: "#f59e0b" },
  baja: { label: "Baja", color: "#94a3b8" },
}

const HISTORY_LABELS: Record<ConsultationHistoryEntry["type"], string> = {
  creado: "Registrada",
  estado: "Cambio de estado",
  asignacion: "Asignación",
  nota: "Nota interna",
  seguimiento: "Seguimiento",
}

const DEFAULT_ASSIGNMENTS = ["Sin asignar", "Equipo Comercial", "Lucía Fernández", "Federico Guzmán", "Carlos Medina"]

export function DashboardOverview({ consultations }: DashboardOverviewProps) {
  const now = Date.now()

  const total = consultations.length
  const closed = consultations.filter((item) => item.status === "cerrado")
  const active = consultations.filter((item) => item.status !== "cerrado")
  const overdueFollowUps = consultations.filter(
    (item) =>
      item.status !== "cerrado" &&
      item.followUpDate &&
      new Date(item.followUpDate).getTime() < now,
  )
  const upcomingFollowUps = consultations
    .filter((item) => item.followUpDate && new Date(item.followUpDate).getTime() >= now)
    .sort(
      (a, b) =>
        new Date(a.followUpDate ?? "").getTime() - new Date(b.followUpDate ?? "").getTime(),
    )
    .slice(0, 6)

  const conversionRate = total === 0 ? 0 : Math.round((closed.length / total) * 100)

  const averageOpenDays = averageDays(active.map((item) => ({ start: item.createdAt, end: null })))
  const averageCloseDays = averageDays(
    closed.map((item) => ({ start: item.createdAt, end: item.updatedAt })),
  )

  const startOfWeek = getWeekStart()
  const newThisWeek = consultations.filter((item) => new Date(item.createdAt) >= startOfWeek).length

  const pipelineData = (Object.keys(STATUS_DETAILS) as Consultation["status"][]).map(
    (status) => ({
      status,
      label: STATUS_DETAILS[status].label,
      value: consultations.filter((item) => item.status === status).length,
      color: STATUS_DETAILS[status].color,
    }),
  )

  const priorityData = Object.entries(PRIORITY_DETAILS).map(([priority, meta]) => {
    const count = consultations.filter((item) => item.priority === priority).length
    return {
      priority,
      label: meta.label,
      value: count,
      color: meta.color,
      share: total === 0 ? 0 : Math.round((count / total) * 100),
    }
  })

  const channelData = buildDistribution(
    consultations.map((item) => item.channel),
    {
      web: "Sitio web",
      whatsapp: "WhatsApp",
      email: "Email",
      referido: "Referido",
      showroom: "Showroom",
    },
  )

  const tagDistribution = buildDistribution(
    consultations.flatMap((item) => item.tags),
  ).slice(0, 6)

  let teamLoad = Array.from(
    consultations.reduce<Map<string, { total: number; abiertos: number; alta: number }>>(
      (acc, item) => {
        const key = (item.assignedTo && item.assignedTo.trim().length > 0 ? item.assignedTo : "Sin asignar") ?? "Sin asignar"
        if (!acc.has(key)) {
          acc.set(key, { total: 0, abiertos: 0, alta: 0 })
        }
        const stats = acc.get(key)!
        stats.total += 1
        if (item.status !== "cerrado") {
          stats.abiertos += 1
        }
        if (item.priority === "alta") {
          stats.alta += 1
        }
        return acc
      },
      new Map(),
    ),
  )
    .map(([name, stats]) => ({
      name,
      ...stats,
    }))
    .sort((a, b) => b.abiertos - a.abiertos)

  if (teamLoad.length === 0) {
    teamLoad = [{ name: "Sin asignar", total: 0, abiertos: 0, alta: 0 }]
  }

  const totalInteractions = consultations.reduce(
    (sum, item) => sum + item.history.length,
    0,
  )
  const avgInteractions = total === 0 ? 0 : (totalInteractions / total).toFixed(1)

  const recentHistory = consultations
    .flatMap((item) =>
      item.history.map((entry) => ({
        ...entry,
        consultationId: item.id,
        consultationName: item.name,
        status: item.status,
      })),
    )
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 10)

  const assignedSuggestions = Array.from(
    new Set([
      ...DEFAULT_ASSIGNMENTS,
      ...consultations.map((item) => item.assignedTo).filter(Boolean),
    ]),
  )

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <Badge className="w-fit bg-primary/10 text-primary">Visión general • Dashboard interno</Badge>
          <h1 className="text-3xl font-bold text-foreground">Panel estratégico</h1>
          <p className="text-sm text-muted-foreground">
            Supervisá el embudo comercial, priorizá seguimientos críticos y mantené informado al equipo en un solo lugar.
          </p>
        </div>
        <OverviewQuickActions assignedSuggestions={assignedSuggestions} />
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Consultas totales"
          value={formatNumber(total)}
          description={`${formatNumber(newThisWeek)} nuevas esta semana`}
          icon={<Compass className="h-5 w-5 text-primary" />}
        />
        <MetricCard
          title="Tasa de cierre"
          value={`${conversionRate}%`}
          description={`${formatNumber(closed.length)} operaciones ganadas`}
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
        />
        <MetricCard
          title="Seguimientos vencidos"
          value={formatNumber(overdueFollowUps.length)}
          description="Revisar hoy para evitar fugas"
          tone={overdueFollowUps.length > 0 ? "alert" : "neutral"}
          icon={<AlertTriangle className="h-5 w-5 text-red-500" />}
        />
        <MetricCard
          title="Tiempo promedio abierto"
          value={`${averageOpenDays.toFixed(1)} días`}
          description={
            averageCloseDays > 0
              ? `${averageCloseDays.toFixed(1)} días promedio para cerrar`
              : "Sin cierres recientes para comparar"
          }
          icon={<Clock3 className="h-5 w-5 text-slate-500" />}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr,1fr]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">Embudo de ventas</CardTitle>
              <p className="text-sm text-muted-foreground">
                Estado actual de las consultas en cada etapa del proceso.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/20 text-primary">
              {formatNumber(active.length)} activas
            </Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            <PipelineChart data={pipelineData} />
            <div className="grid gap-4 sm:grid-cols-2">
              {pipelineData.map((item) => (
                <div key={item.status} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{item.label}</p>
                    <p className="text-xs text-slate-500">
                      {total === 0 ? "0%" : `${Math.round((item.value / total) * 100)}% del total`}
                    </p>
                  </div>
                  <SpanBadge color={item.color}>{formatNumber(item.value)}</SpanBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg font-semibold text-slate-800">Prioridades</CardTitle>
            <p className="text-sm text-muted-foreground">Distribución de urgencia para planificar la semana.</p>
          </CardHeader>
          <CardContent className="space-y-5">
            {priorityData.map((item) => (
              <div key={item.priority} className="space-y-2 rounded-xl border border-slate-100 bg-white/70 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="font-semibold text-slate-900">{formatNumber(item.value)}</span>
                </div>
                <Progress value={item.share} className="h-2 bg-slate-100" />
                <p className="text-xs text-slate-500">{item.share}% del total</p>
              </div>
            ))}
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700">
              <Flame className="mr-2 inline h-4 w-4" />
              {formatNumber(priorityData.find((item) => item.priority === "alta")?.value ?? 0)} leads requieren acción hoy.
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr,1.4fr]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">Seguimientos y agenda</CardTitle>
              <p className="text-sm text-muted-foreground">
                Priorizá lo que necesita atención inmediata y planificá los próximos pasos.
              </p>
            </div>
            <Badge variant="outline" className="border-red-200 text-red-600">
              {formatNumber(overdueFollowUps.length)} vencidos
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                Seguimientos pendientes
              </h3>
              {overdueFollowUps.length === 0 ? (
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                  No hay seguimientos vencidos. ¡Buen trabajo de seguimiento!
                </p>
              ) : (
                <ScrollArea className="max-h-40 rounded-lg border border-red-100 bg-red-50">
                  <div className="divide-y divide-red-100">
                    {overdueFollowUps.map((item) => (
                      <div key={item.id} className="space-y-1 p-3 text-sm text-red-700">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-xs">
                          {item.projectType || "Proyecto sin clasificar"} · {formatRelative(item.followUpDate)}
                        </p>
                        <p className="text-xs text-red-500">Responsable: {item.assignedTo || "Sin asignar"}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CalendarClock className="h-4 w-4 text-primary" />
                Próximos compromisos
              </h3>
              {upcomingFollowUps.length === 0 ? (
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                  No hay seguimientos programados. Sumá recordatorios para no perder oportunidades.
                </p>
              ) : (
                <div className="space-y-3">
                  {upcomingFollowUps.map((item) => (
                    <div key={item.id} className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.projectType || "Proyecto sin clasificar"}</p>
                      </div>
                      <div className="text-xs text-right text-slate-500">
                        <p>{formatDateTime(item.followUpDate)}</p>
                        <p className="italic text-slate-400">{formatRelative(item.followUpDate)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">Equipo y carga de trabajo</CardTitle>
              <p className="text-sm text-muted-foreground">Distribución de leads y prioridades por responsable.</p>
            </div>
            <Badge variant="outline" className="border-slate-200 text-slate-700">
              {formatNumber(totalInteractions)} interacciones
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-muted-foreground">
              Promedio de {avgInteractions} interacciones por consulta. Reforzá la colaboración para acelerar cierres.
            </p>
            <div className="space-y-3">
              {teamLoad.map((member) => (
                <div key={member.name} className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-slate-400" />
                      <span className="font-semibold text-slate-800">{member.name}</span>
                    </div>
                    <span className="text-xs text-slate-500">
                      {formatNumber(member.abiertos)} abiertos · {formatNumber(member.total)} totales
                    </span>
                  </div>
                  <Progress
                    value={member.total === 0 ? 0 : (member.abiertos / member.total) * 100}
                    className="mt-2 h-2 bg-slate-100"
                  />
                  {member.alta > 0 && (
                    <p className="mt-2 text-xs text-red-500">{formatNumber(member.alta)} de alta prioridad pendientes.</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr,1.4fr]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">Actividad reciente</CardTitle>
              <p className="text-sm text-muted-foreground">
                Detalle de los últimos movimientos para que nada quede sin seguimiento.
              </p>
            </div>
            <Badge variant="outline" className="border-slate-200 text-slate-600">
              {formatNumber(recentHistory.length)} registros
            </Badge>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-[380px] pr-4">
              <ul className="space-y-4">
                {recentHistory.map((entry) => (
                  <li key={entry.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{formatDateTime(entry.at)}</span>
                      <span>{entry.by}</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-800">{entry.consultationName}</p>
                    <p className="mt-2 text-sm text-slate-600">{entry.note}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <Badge className="bg-slate-100 text-slate-600">{HISTORY_LABELS[entry.type]}</Badge>
                      <Badge className="bg-slate-900 text-white">#{entry.consultationId}</Badge>
                      <Badge className="bg-primary/10 text-primary">
                        {STATUS_DETAILS[entry.status as Consultation["status"]]?.label ?? "Estado"}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg font-semibold text-slate-800">Canales y tendencias</CardTitle>
            <p className="text-sm text-muted-foreground">Identificá qué canales y etiquetas están impulsando más oportunidades.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <BarChart3 className="h-4 w-4 text-primary" />
                Rendimiento por canal
              </h3>
              <div className="space-y-2">
                {channelData.map((item) => (
                  <div key={item.key} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className="font-semibold text-slate-900">{formatNumber(item.count)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Activity className="h-4 w-4 text-primary" />
                Etiquetas destacadas
              </h3>
              {tagDistribution.length === 0 ? (
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                  Aún no se registraron etiquetas en las consultas.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {tagDistribution.map((item) => (
                    <Badge key={item.key} variant="outline" className="border-slate-200 bg-slate-50 text-slate-600">
                      #{item.label} · {formatNumber(item.count)}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

type MetricCardProps = {
  title: string
  value: string
  description: string
  icon: ReactNode
  tone?: "default" | "alert" | "neutral"
}

function MetricCard({ title, value, description, icon, tone = "default" }: MetricCardProps) {
  const toneClass =
    tone === "alert"
      ? "border-red-200 bg-red-50"
      : tone === "neutral"
        ? "border-slate-200 bg-white"
        : "border-primary/10 bg-white"

  return (
    <Card className={`${toneClass} shadow-sm`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

type DistributionMap = Record<string, { count: number; label: string }>

function buildDistribution<T extends string>(
  data: T[],
  labelsMap?: Partial<Record<T, string>>,
) {
  const map: DistributionMap = {}
  data.forEach((item) => {
    if (!item) {
      return
    }
    const label = labelsMap?.[item] ?? item
    if (!map[item]) {
      map[item] = { count: 0, label }
    }
    map[item].count += 1
  })

  return Object.entries(map)
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => b.count - a.count)
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("es-AR").format(value)
}

function averageDays(ranges: { start: string; end: string | null }[]) {
  if (ranges.length === 0) {
    return 0
  }

  const now = Date.now()
  const total = ranges.reduce((sum, range) => {
    const start = new Date(range.start).getTime()
    const end = range.end ? new Date(range.end).getTime() : now
    const diff = Math.max(end - start, 0)
    return sum + diff / (1000 * 60 * 60 * 24)
  }, 0)

  return total / ranges.length
}

function getWeekStart() {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1) // lunes como inicio
  const weekStart = new Date(now)
  weekStart.setDate(diff)
  weekStart.setHours(0, 0, 0, 0)
  return weekStart
}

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

function SpanBadge({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm"
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  )
}


