import { NextResponse } from "next/server"

import { updateConsultation } from "@/lib/consultations"
import type { ConsultationUpdatePayload } from "@/types/consultation"

interface RouteParams {
  params: {
    id: string
  }
}

export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const id = params.id
    const body = (await request.json()) as Partial<ConsultationUpdatePayload>

    const updated = await updateConsultation(id, {
      status: body.status,
      priority: body.priority,
      assignedTo: body.assignedTo?.trim(),
      followUpDate: body.followUpDate ?? null,
      tags: body.tags,
      note: body.note,
      updatedBy: body.updatedBy,
    })

    if (!updated) {
      return NextResponse.json({ error: "Consulta no encontrada." }, { status: 404 })
    }

    return NextResponse.json({ data: updated })
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo actualizar la consulta.", details: String(error) },
      { status: 500 },
    )
  }
}


