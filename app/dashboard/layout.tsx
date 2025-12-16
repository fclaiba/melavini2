import type { Metadata } from "next"
import type { ReactNode } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { LogoutButton } from "@/components/dashboard/logout-button"
import { AUTH_COOKIE_NAME, DASHBOARD_EMAIL, isDashboardSession } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Dashboard interno | Consultas de clientes",
  description: "Panel interno para gestionar consultas y seguimientos de clientes.",
}

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME)
  if (!isDashboardSession(sessionCookie?.value)) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/10 to-background">
      <header className="border-b border-primary/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div className="space-y-2">
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              Melavini • Gestión Comercial
            </span>
            <h1 className="text-3xl font-bold text-foreground">Panel interno de consultas</h1>
            <p className="text-sm text-muted-foreground">
              Controlá tus leads con la misma identidad visual de la landing.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{DASHBOARD_EMAIL}</p>
              <p className="text-xs text-muted-foreground">Sesión activa • Acceso administrador</p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-3xl border border-primary/10 bg-white/90 p-8 shadow-xl backdrop-blur">
          {children}
        </div>
      </main>
    </div>
  )
}

