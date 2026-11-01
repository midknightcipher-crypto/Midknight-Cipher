"use client"

import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import { apiClient } from "@/lib/api-client"
import { useRouter } from "next/navigation"

export function TopNav() {
  const router = useRouter()

  const handleLogout = async () => {
    await apiClient.logout()
    router.push("/login")
  }

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Admin Panel</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          <span>Admin</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
