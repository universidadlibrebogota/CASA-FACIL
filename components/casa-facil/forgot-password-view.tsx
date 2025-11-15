"use client"

import { useState } from "react"
import type { View } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, CheckCircle } from "lucide-react"

interface ForgotPasswordViewProps {
  setCurrentView: (view: View) => void
}

export default function ForgotPasswordView({ setCurrentView }: ForgotPasswordViewProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)

  // Lógica de recuperación de contraseña
  const handleResetPassword = () => {
    setError("")

    // Validación
    if (!email) {
      setError("Por favor ingresa tu correo electrónico")
      return
    }

    // Simulación de envío exitoso
    setShowSuccess(true)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#2D4BA8] px-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardContent className="pt-10 pb-10 text-center space-y-4">
            <div className="flex justify-center">
              <div className="bg-[#4ADE80] p-4 rounded-full">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-[#1E3A8A]">¡Enlace enviado!</h2>
            <p className="text-muted-foreground leading-relaxed">
              Si el correo existe en nuestro sistema, recibirás un enlace para restablecer tu contraseña.
            </p>
            <Button onClick={() => setCurrentView("login")} className="bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white">
              Volver al inicio de sesión
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#2D4BA8] px-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-[#1E3A8A] p-3 rounded-full">
              <Home className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Recuperar contraseña</CardTitle>
          <CardDescription>Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleResetPassword()}
            />
          </div>

          {error && <div className="text-red-600 text-sm font-medium bg-red-50 p-3 rounded-md">{error}</div>}

          <Button className="w-full bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white" onClick={handleResetPassword}>
            Enviar enlace de recuperación
          </Button>

          <div className="text-center text-sm">
            <button onClick={() => setCurrentView("login")} className="text-[#1E3A8A] font-semibold hover:underline">
              Volver al inicio de sesión
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
