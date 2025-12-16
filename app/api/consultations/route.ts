import { NextResponse } from "next/server"

import { addConsultation, readConsultations } from "@/lib/consultations"
import type { ConsultationCreatePayload } from "@/types/consultation"

export async function GET() {
  try {
    const consultations = await readConsultations()
    return NextResponse.json({ data: consultations })
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudieron obtener las consultas.", details: String(error) },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ConsultationCreatePayload>

    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json(
        { error: "Los campos nombre, email, teléfono y mensaje son obligatorios." },
        { status: 400 },
      )
    }

    const consultation = await addConsultation({
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      message: body.message.trim(),
      channel: body.channel,
      projectType: body.projectType?.trim(),
      source: body.source?.trim(),
      priority: body.priority,
      assignedTo: body.assignedTo?.trim(),
      followUpDate: body.followUpDate ?? null,
      company: body.company?.trim(),
      tags: body.tags,
    })

    return NextResponse.json({ data: consultation }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo crear la consulta.", details: String(error) },
      { status: 500 },
    )
  }
}


