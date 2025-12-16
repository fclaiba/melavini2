"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

import { NewConsultationDialog } from "@/components/dashboard/new-consultation-dialog"
import { Button } from "@/components/ui/button"
import { ListChecks } from "lucide-react"

type OverviewQuickActionsProps = {
  assignedSuggestions: string[]
}

export function OverviewQuickActions({ assignedSuggestions }: OverviewQuickActionsProps) {
  const router = useRouter()

  return (
    <div className="flex flex-wrap gap-3">
      <NewConsultationDialog
        onCreated={() => {
          router.refresh()
        }}
        assignedSuggestions={assignedSuggestions}
      />
      <Button asChild variant="outline" className="border-slate-300 text-slate-600">
        <Link href="/dashboard/consultas" className="flex items-center gap-2">
          <ListChecks className="h-4 w-4" />
          Ver tablero operativo
        </Link>
      </Button>
    </div>
  )
}


