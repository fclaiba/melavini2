import Image from "next/image"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AUTH_COOKIE_NAME, DASHBOARD_EMAIL, isDashboardSession } from "@/lib/auth"

import { LoginForm } from "./login-form"

export default async function LoginPage() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME)
  if (isDashboardSession(sessionCookie?.value)) {
    redirect("/dashboard/consultas")
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/10 to-background px-4 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_rgba(255,255,255,0))]" />
      <Card className="relative w-full max-w-md border border-primary/10 bg-white/95 shadow-2xl backdrop-blur">
        <CardHeader className="space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/5">
            <Image src="/images/melavini.svg" alt="Melavini" width={120} height={32} priority className="h-10 w-auto" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold text-foreground">Acceso al dashboard</CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              Gestioná las consultas de clientes con la misma experiencia de nuestra landing.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <LoginForm />
          <p className="text-center text-xs text-muted-foreground">
            Usuario habilitado: <span className="font-semibold text-foreground">{DASHBOARD_EMAIL}</span>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

