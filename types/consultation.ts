export type ConsultationChannel = "web" | "whatsapp" | "email" | "referido" | "showroom"

export type ConsultationStatus = "nuevo" | "contactado" | "en_proceso" | "agendado" | "cerrado"

export type ConsultationPriority = "alta" | "media" | "baja"

export type ConsultationHistoryType = "creado" | "estado" | "asignacion" | "nota" | "seguimiento"

export interface ConsultationHistoryEntry {
  id: string
  type: ConsultationHistoryType
  note: string
  by: string
  at: string
  metadata?: Record<string, unknown>
}

export interface Consultation {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  message: string
  channel: ConsultationChannel
  projectType?: string
  source?: string
  status: ConsultationStatus
  priority: ConsultationPriority
  assignedTo: string
  followUpDate?: string | null
  tags: string[]
  createdAt: string
  updatedAt: string
  history: ConsultationHistoryEntry[]
}

export interface ConsultationCreatePayload {
  name: string
  email: string
  phone: string
  message: string
  channel?: ConsultationChannel
  projectType?: string
  source?: string
  priority?: ConsultationPriority
  assignedTo?: string
  followUpDate?: string | null
  company?: string
  tags?: string[]
}

export interface ConsultationUpdatePayload {
  status?: ConsultationStatus
  priority?: ConsultationPriority
  assignedTo?: string
  followUpDate?: string | null
  tags?: string[]
  note?: string
  updatedBy?: string
}


