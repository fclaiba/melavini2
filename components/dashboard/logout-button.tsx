"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Loader2, LogOut } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function LogoutButton() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" })
      if (!response.ok) {
        throw new Error("No se pudo cerrar la sesión.")
      }
      toast({
        title: "Sesión finalizada",
        description: "Has cerrado sesión correctamente.",
      })
      router.replace("/auth/login")
      router.refresh()
    } catch (error) {
      toast({
        title: "Error al cerrar sesión",
        description: error instanceof Error ? error.message : "Intentá nuevamente.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant="outline" className="border-slate-300 text-slate-600" onClick={handleLogout} disabled={loading}>
      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogOut className="mr-2 h-4 w-4" />}
      Cerrar sesión
    </Button>
  )
}


