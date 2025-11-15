"use client"

import type { View } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Home, Calculator, FileText, LogOut } from "lucide-react"

interface HeaderProps {
  currentView: View
  setCurrentView: (view: View) => void
  onLogout: () => void
}

export default function Header({ currentView, setCurrentView, onLogout }: HeaderProps) {
  return (
    <header className="bg-[#1E3A8A] text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Home className="h-8 w-8" />
            <h1 className="text-2xl font-bold">Casa Fácil</h1>
          </div>

          {/* Menú de navegación */}
          <nav className="hidden md:flex items-center gap-4">
            <Button
              variant={currentView === "dashboard" ? "secondary" : "ghost"}
              onClick={() => setCurrentView("dashboard")}
              className="text-white hover:text-white hover:bg-[#2D4BA8]"
            >
              <Home className="h-4 w-4 mr-2" />
              Perfil
            </Button>

            <Button
              variant={currentView === "simulator" ? "secondary" : "ghost"}
              onClick={() => setCurrentView("simulator")}
              className="text-white hover:text-white hover:bg-[#2D4BA8]"
            >
              <Calculator className="h-4 w-4 mr-2" />
              Simulador
            </Button>

            <Button
              variant={currentView === "tracking" ? "secondary" : "ghost"}
              onClick={() => setCurrentView("tracking")}
              className="text-white hover:text-white hover:bg-[#2D4BA8]"
            >
              <FileText className="h-4 w-4 mr-2" />
              Seguimiento
            </Button>

            <Button variant="ghost" onClick={onLogout} className="text-white hover:text-white hover:bg-red-600">
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar sesión
            </Button>
          </nav>

          {/* Menú móvil */}
          <div className="md:hidden flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => setCurrentView("dashboard")} className="text-white">
              <Home className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCurrentView("simulator")} className="text-white">
              <Calculator className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCurrentView("tracking")} className="text-white">
              <FileText className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={onLogout} className="text-white">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
