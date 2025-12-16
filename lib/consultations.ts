import { promises as fs } from "fs"
import path from "path"
import { randomUUID } from "crypto"

import type {
  Consultation,
  ConsultationCreatePayload,
  ConsultationHistoryEntry,
  ConsultationUpdatePayload,
} from "@/types/consultation"

const DATA_DIR = path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "consultations.json")

async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE)
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(DATA_FILE, "[]", "utf8")
  }
}

async function writeConsultations(consultations: Consultation[]) {
  await ensureDataFile()
  await fs.writeFile(DATA_FILE, JSON.stringify(consultations, null, 2), "utf8")
}

export async function readConsultations(): Promise<Consultation[]> {
  await ensureDataFile()
  const raw = await fs.readFile(DATA_FILE, "utf8")

  try {
    const data = JSON.parse(raw) as Consultation[]
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export async function addConsultation(payload: ConsultationCreatePayload): Promise<Consultation> {
  const now = new Date().toISOString()
  const consultations = await readConsultations()

  const historyEntry: ConsultationHistoryEntry = {
    id: randomUUID(),
    type: "creado",
    note: `Consulta creada desde ${payload.source?.trim() || `canal ${payload.channel ?? "sitio web"}`}.`,
    by: payload.assignedTo && payload.assignedTo !== "Sin asignar" ? payload.assignedTo : "Sistema",
    at: now,
  }

  const consultation: Consultation = {
    id: randomUUID(),
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    company: payload.company,
    message: payload.message,
    channel: payload.channel ?? "web",
    projectType: payload.projectType,
    source: payload.source ?? "Sitio web",
    status: "nuevo",
    priority: payload.priority ?? "media",
    assignedTo: payload.assignedTo ?? "Sin asignar",
    followUpDate: payload.followUpDate ?? null,
    tags: payload.tags ?? [],
    createdAt: now,
    updatedAt: now,
    history: [historyEntry],
  }

  consultations.unshift(consultation)
  await writeConsultations(consultations)
  return consultation
}

export async function updateConsultation(
  id: string,
  updates: ConsultationUpdatePayload,
): Promise<Consultation | null> {
  const consultations = await readConsultations()
  const index = consultations.findIndex((consultation) => consultation.id === id)

  if (index === -1) {
    return null
  }

  const now = new Date().toISOString()
  const existing = consultations[index]
  const updatedBy = updates.updatedBy ?? "Equipo Melavini"
  const historyEntries: ConsultationHistoryEntry[] = []

  if (typeof updates.status === "string" && updates.status !== existing.status) {
    historyEntries.push({
      id: randomUUID(),
      type: "estado",
      note: `Estado actualizado de ${existing.status} a ${updates.status}.`,
      by: updatedBy,
      at: now,
    })
  }

  if (typeof updates.assignedTo === "string" && updates.assignedTo !== existing.assignedTo) {
    historyEntries.push({
      id: randomUUID(),
      type: "asignacion",
      note: `Responsable actualizado de ${existing.assignedTo || "Sin asignar"} a ${updates.assignedTo}.`,
      by: updatedBy,
      at: now,
    })
  }

  if (typeof updates.priority === "string" && updates.priority !== existing.priority) {
    historyEntries.push({
      id: randomUUID(),
      type: "nota",
      note: `Prioridad actualizada de ${existing.priority} a ${updates.priority}.`,
      by: updatedBy,
      at: now,
    })
  }

  if (updates.note && updates.note.trim().length > 0) {
    historyEntries.push({
      id: randomUUID(),
      type: "nota",
      note: updates.note.trim(),
      by: updatedBy,
      at: now,
    })
  }

  if (Array.isArray(updates.tags)) {
    const sanitizedIncoming = updates.tags.map((tag) => tag.trim()).filter((tag) => tag.length > 0)
    const currentJoined = existing.tags.slice().sort().join("|")
    const incomingJoined = sanitizedIncoming.slice().sort().join("|")

    if (incomingJoined !== currentJoined) {
      historyEntries.push({
        id: randomUUID(),
        type: "nota",
        note:
          sanitizedIncoming.length > 0
            ? `Etiquetas actualizadas: ${sanitizedIncoming.join(", ")}.`
            : "Etiquetas eliminadas.",
        by: updatedBy,
        at: now,
      })
    }
  }
  const followUpChanged =
    updates.followUpDate !== undefined &&
    ((updates.followUpDate && updates.followUpDate !== existing.followUpDate) ||
      (!updates.followUpDate && existing.followUpDate))

  if (followUpChanged) {
    historyEntries.push({
      id: randomUUID(),
      type: "seguimiento",
      note: updates.followUpDate
        ? `Seguimiento agendado para ${new Date(updates.followUpDate).toLocaleString("es-AR")}.`
        : "Seguimiento eliminado.",
      by: updatedBy,
      at: now,
    })
  }

  const sanitizedTags =
    updates.tags?.map((tag) => tag.trim()).filter((tag) => tag.length > 0) ?? existing.tags

  const nextConsultation: Consultation = {
    ...existing,
    status: updates.status ?? existing.status,
    priority: updates.priority ?? existing.priority,
    assignedTo: updates.assignedTo ?? existing.assignedTo,
    followUpDate: updates.followUpDate === undefined ? existing.followUpDate : updates.followUpDate,
    tags: updates.tags === undefined ? existing.tags : sanitizedTags,
    updatedAt: now,
    history: [...historyEntries, ...existing.history],
  }

  consultations[index] = nextConsultation
  await writeConsultations(consultations)
  return nextConsultation
}

