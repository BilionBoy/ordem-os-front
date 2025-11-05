"use client"

import { Home, Kanban, List, Users, Settings, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BarraLateralProps {
  currentView: string
  onViewChange: (view: string) => void
  isOpen: boolean
  onClose: () => void
}

export function BarraLateral({ currentView, onViewChange, isOpen, onClose }: BarraLateralProps) {
  const menus = [
    { id: "painel", label: "Painel", icon: Home },
    { id: "kanban", label: "Quadro Kanban", icon: Kanban },
    { id: "ordens", label: "Ordens de Serviço", icon: List },
    { id: "tecnicos", label: "Técnicos", icon: Users },
    { id: "clientes", label: "Clientes", icon: Users },
    { id: "configuracoes", label: "Configurações", icon: Settings },
  ]

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed left-0 top-0 h-screen w-64 bg-primary text-primary-foreground transition-all duration-300 z-40 lg:relative lg:z-0 lg:translate-x-0 flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-6 border-b border-primary/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
              <span className="font-bold text-primary text-sm">OS</span>
            </div>
            <span className="font-bold text-lg">OSControl</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menus.map((menu) => {
            const Icon = menu.icon
            const isActive = currentView === menu.id
            return (
              <button
                key={menu.id}
                onClick={() => {
                  onViewChange(menu.id)
                  onClose()
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 text-left",
                  isActive
                    ? "bg-primary-foreground text-primary font-semibold"
                    : "hover:bg-primary/80 text-primary-foreground/90",
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{menu.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-primary/20">
          <p className="text-xs text-primary-foreground/70">v0.1.0</p>
        </div>
      </div>
    </>
  )
}
