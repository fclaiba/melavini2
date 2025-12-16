"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { DASHBOARD_EMAIL } from "@/lib/auth"
import { Loader2, Lock } from "lucide-react"

export function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [formData, setFormData] = useState({ email: DASHBOARD_EMAIL, password: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email.trim(), password: formData.password }),
      })

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string }
        throw new Error(payload.error ?? "Credenciales inválidas.")
      }

      toast({
        title: "Bienvenido de nuevo",
        description: "Sesión iniciada correctamente.",
      })
      router.replace("/dashboard/consultas")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesión. Volvé a intentarlo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium text-foreground">
          Usuario
        </Label>
        <Input
          id="email"
          type="email"
          required
          placeholder="admin@email.com"
          className="h-12 border-border bg-white text-base text-foreground focus-visible:ring-primary"
          value={formData.email}
          onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-medium text-foreground">
          Contraseña
        </Label>
        <Input
          id="password"
          type="password"
          required
          placeholder="Ingresá la contraseña"
          className="h-12 border-border bg-white text-base text-foreground focus-visible:ring-primary"
          value={formData.password}
          onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))}
        />
      </div>

      {error && (
        <Alert variant="destructive" className="border border-red-200 bg-red-50 text-red-700">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Verificando...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Lock className="h-4 w-4" />
            Iniciar sesión
          </span>
        )}
      </Button>
    </form>
  )
}

