"use client"

import { useState } from "react"
import type { View, User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { CheckCircle2, TrendingUp, Calculator, FileText } from 'lucide-react'

interface LoginViewProps {
  setCurrentView: (view: View) => void
  setUser: (user: User) => void
}

export default function LoginView({ setCurrentView, setUser }: LoginViewProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  // Lógica de inicio de sesión
  const handleLogin = () => {
    setError("")

    // Validación: campos llenos
    if (!email || !password) {
      setError("Por favor completa todos los campos")
      return
    }

    // Simulación de login exitoso
    setUser({
      name: "Usuario Demo",
      email: email,
    })

    // Cambiar a vista de dashboard
    setCurrentView("dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1E3A8A] via-[#2D4BA8] to-[#4F7DD9] relative overflow-hidden">
      {/* Patrón de fondo sutil */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Contenedor principal con dos columnas */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* COLUMNA IZQUIERDA: Formulario */}
          <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/10 p-8 lg:p-10 hover:scale-[1.02] transition-all duration-300">
            <div className="flex justify-center mb-5">
              <Image
                src="/logo-casafacil.png"
                alt="Casa Fácil Logo"
                width={120}
                height={100}
                className="object-contain"
                style={{ height: "100px" }}
              />
            </div>

            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-[#1E3A8A] mb-2">
                Bienvenido a Casa Fácil
              </h1>
              <p className="text-sm text-gray-500">
                Inicia sesión para continuar con tu evaluación financiera.
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700">
                  Correo electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="rounded-lg border-gray-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="rounded-lg border-gray-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm font-medium bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              )}

              <Button
                className="w-full bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white rounded-lg py-6 text-base font-semibold"
                onClick={handleLogin}
              >
                Iniciar sesión
              </Button>

              <div className="space-y-3 text-center pt-2">
                <button
                  onClick={() => setCurrentView("forgotPassword")}
                  className="text-[#1E3A8A] hover:underline text-sm font-medium block w-full"
                >
                  ¿Olvidaste tu contraseña?
                </button>

                <div className="text-sm text-gray-600">
                  ¿No tienes cuenta?{" "}
                  <button
                    onClick={() => setCurrentView("register")}
                    className="text-[#1E3A8A] font-semibold hover:underline"
                  >
                    Crear cuenta
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: Sección visual con beneficios */}
          <div className="hidden lg:flex flex-col space-y-8 text-white">
            {/* Ilustración decorativa */}
            <div className="flex justify-center mb-4">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <Image
                  src="/modern-house-financing-illustration-fintech-style.jpg"
                  alt="Ilustración Casa Fácil"
                  width={256}
                  height={256}
                  className="relative z-10 drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Lista de beneficios */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Tu evaluación hipotecaria más fácil
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#4ADE80] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Evaluación de crédito en minutos</h3>
                    <p className="text-white/80 text-sm">Conoce tu capacidad de compra al instante</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-[#4ADE80] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Recomendaciones personalizadas</h3>
                    <p className="text-white/80 text-sm">Encuentra propiedades según tu perfil financiero</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calculator className="w-6 h-6 text-[#4ADE80] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Simulador de cuotas</h3>
                    <p className="text-white/80 text-sm">Calcula y compara diferentes escenarios de crédito</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="w-6 h-6 text-[#4ADE80] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Seguimiento del proceso</h3>
                    <p className="text-white/80 text-sm">Monitorea tu solicitud en cada etapa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <footer className="relative z-10 py-6 border-t border-white/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/90 text-sm">
            <p>© 2025 Casa Fácil – Plataforma de evaluación hipotecaria</p>
            <div className="flex gap-6">
              <button className="hover:text-white hover:underline transition-colors">
                Políticas de privacidad
              </button>
              <button className="hover:text-white hover:underline transition-colors">
                Términos de uso
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
