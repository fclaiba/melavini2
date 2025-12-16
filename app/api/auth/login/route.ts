import { NextResponse } from "next/server"

import {
  AUTH_COOKIE_NAME,
  AUTH_COOKIE_VALUE,
  DASHBOARD_EMAIL,
  DASHBOARD_PASSWORD,
} from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const { email, password } = (await request.json()) as { email?: string; password?: string }

    if (email?.trim().toLowerCase() !== DASHBOARD_EMAIL.toLowerCase() || password !== DASHBOARD_PASSWORD) {
      return NextResponse.json({ error: "Credenciales inválidas." }, { status: 401 })
    }

    const response = NextResponse.json({ ok: true })
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: AUTH_COOKIE_VALUE,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 horas
    })
    return response
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo iniciar sesión. Intentá nuevamente.", details: String(error) },
      { status: 500 },
    )
  }
}


