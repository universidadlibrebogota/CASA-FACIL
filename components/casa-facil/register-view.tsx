"use client"

import { useState } from "react"
import type { View, User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, CheckCircle } from "lucide-react"

interface RegisterViewProps {
  setCurrentView: (view: View) => void
  setUser: (user: User) => void
}

export default function RegisterView({ setCurrentView, setUser }: RegisterViewProps) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showSuccess, setShowSuccess] = useState(false)

  // Lógica de registro
  const handleRegister = () => {
    const newErrors: Record<string, string> = {}

    // Validación de campos
    if (!fullName) newErrors.fullName = "El nombre completo es requerido"
    if (!email) newErrors.email = "El correo electrónico es requerido"
    if (!password) newErrors.password = "La contraseña es requerida"
    if (!confirmPassword) newErrors.confirmPassword = "Confirma tu contraseña"

    // Validación de coincidencia de contraseñas
    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Registro exitoso
    setErrors({})
    setShowSuccess(true)

    // Guardar usuario
    setUser({
      name: fullName,
      email: email,
    })

    // Navegar al dashboard después de 1.5 segundos
    setTimeout(() => {
      setCurrentView("dashboard")
    }, 1500)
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
            <h2 className="text-2xl font-bold text-[#1E3A8A]">¡Cuenta creada exitosamente!</h2>
            <p className="text-muted-foreground">Redirigiendo a tu panel...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#2D4BA8] px-4 py-8">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-[#1E3A8A] p-3 rounded-full">
              <Home className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Crear cuenta</CardTitle>
          <CardDescription>Únete a Casa Fácil y encuentra tu hogar ideal</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Nombre completo</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Juan Pérez"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            {errors.fullName && <p className="text-red-600 text-sm">{errors.fullName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Correo electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <p className="text-red-600 text-sm">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {errors.confirmPassword && <p className="text-red-600 text-sm">{errors.confirmPassword}</p>}
          </div>

          <Button className="w-full bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white" onClick={handleRegister}>
            Crear cuenta
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            ¿Ya tienes cuenta?{" "}
            <button onClick={() => setCurrentView("login")} className="text-[#1E3A8A] font-semibold hover:underline">
              Inicia sesión
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
