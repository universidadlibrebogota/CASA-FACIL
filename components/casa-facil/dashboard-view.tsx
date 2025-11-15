"use client"

import { useState, useEffect } from "react"
import type { View, User, EvaluationData, Results, Property, SavedEvaluation } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { TrendingUp, AlertCircle, CheckCircle, Calculator, ArrowRight, ArrowLeft, Plus, Eye, FileText, Trash2 } from 'lucide-react'

interface DashboardViewProps {
  user: User | null
  evaluationData: EvaluationData | null
  setEvaluationData: (data: EvaluationData) => void
  setResults: (results: Results) => void
  setCurrentView: (view: View) => void
  evaluations: SavedEvaluation[]
  onCreateNewEvaluation: () => void
  onLoadEvaluation: (id: string) => void
  onSaveEvaluation: (data: EvaluationData, results: Results | null, status: string) => void
  onDeleteEvaluation: (id: string) => void
}

export default function DashboardView({
  user,
  evaluationData,
  setEvaluationData,
  setResults,
  setCurrentView,
  evaluations,
  onCreateNewEvaluation,
  onLoadEvaluation,
  onSaveEvaluation,
  onDeleteEvaluation,
}: DashboardViewProps) {
  const [evaluationStep, setEvaluationStep] = useState(1)
  
  // Estado del formulario
  const [formData, setFormData] = useState<EvaluationData>(
    evaluationData || {
      fullName: user?.name || "",
      documentType: "CC",
      documentNumber: "",
      age: 0,
      maritalStatus: "Soltero",
      city: "Bogotá",
      stratum: 3,
      monthlyIncome: 0,
      householdIncome: 0,
      contractType: "Indefinido",
      jobSeniority: 0,
      monthlyDebts: 0,
      creditHistory: "Bueno",
      initialSavings: 0,
    },
  )

  const [errors, setErrors] = useState<string[]>([])
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null)

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [evaluationToDelete, setEvaluationToDelete] = useState<string | null>(null)

  useEffect(() => {
    if (evaluationData) {
      setFormData(evaluationData)
    }
  }, [evaluationData])

  // Calcular completitud del perfil
  const calculateCompleteness = () => {
    const fields = Object.values(formData)
    const filledFields = fields.filter((f) => f !== "" && f !== 0).length
    return Math.round((filledFields / fields.length) * 100)
  }

  const validateStep1 = () => {
    const requiredErrors: string[] = []
    if (!formData.fullName) requiredErrors.push("Nombre completo")
    if (!formData.documentNumber) requiredErrors.push("Número de documento")
    if (formData.age < 18) requiredErrors.push("Edad válida (mayor de 18)")

    setErrors(requiredErrors)
    return requiredErrors.length === 0
  }

  const handleContinueToStep2 = () => {
    if (validateStep1()) {
      setEvaluationStep(2)
      onSaveEvaluation(formData, null, "En progreso")
    }
  }

  const handleBackToStep1 = () => {
    setEvaluationStep(1)
    setErrors([])
  }

  const calculateEvaluation = () => {
    setErrors([])

    // Validar campos financieros obligatorios
    const requiredErrors: string[] = []
    if (formData.monthlyIncome <= 0) requiredErrors.push("Ingreso mensual")
    if (formData.householdIncome <= 0) requiredErrors.push("Ingreso del hogar")

    if (requiredErrors.length > 0) {
      setErrors(requiredErrors)
      return
    }

    // Cálculo del score (0-100)
    let score = 50 // Base

    // Factor de ingreso
    if (formData.monthlyIncome >= 5000000) score += 15
    else if (formData.monthlyIncome >= 3000000) score += 10
    else if (formData.monthlyIncome >= 2000000) score += 5

    // Factor de historial crediticio
    if (formData.creditHistory === "Bueno") score += 20
    else if (formData.creditHistory === "Regular") score += 10
    else score -= 10

    // Factor de deudas
    const debtRatio = formData.monthlyDebts / formData.monthlyIncome
    if (debtRatio < 0.3) score += 15
    else if (debtRatio < 0.5) score += 5
    else score -= 10

    // Factor de ahorro inicial
    if (formData.initialSavings >= 30000000) score += 10
    else if (formData.initialSavings >= 15000000) score += 5

    // Limitar score entre 0 y 100
    score = Math.max(0, Math.min(100, score))

    // Calcular presupuesto de vivienda
    const maxMonthlyPayment = formData.householdIncome * 0.3
    const minBudget = maxMonthlyPayment * 120 // ~10 años
    const maxBudget = maxMonthlyPayment * 240 // ~20 años

    // Determinar nivel de riesgo
    let riskLevel = "Alto"
    if (score >= 70) riskLevel = "Bajo"
    else if (score >= 50) riskLevel = "Medio"

    // Determinar estrato recomendado
    const recommendedStratum = Math.min(6, Math.max(2, formData.stratum))

    // Generar propiedades sugeridas
    const properties: Property[] = generateProperties(minBudget, maxBudget, formData.city, recommendedStratum, score)

    // Guardar resultados
    const results: Results = {
      score,
      minBudget,
      maxBudget,
      riskLevel,
      recommendedStratum,
      properties,
    }

    setCalculatedScore(score)
    setEvaluationData(formData)
    setResults(results)
    
    onSaveEvaluation(formData, results, "Enviada")

    // Navegar a vista de resultados
    setCurrentView("results")
  }

  // Función para generar propiedades simuladas
  const generateProperties = (
    minBudget: number,
    maxBudget: number,
    city: string,
    stratum: number,
    score: number,
  ): Property[] => {
    const properties: Property[] = []
    const avgBudget = (minBudget + maxBudget) / 2

    // Propiedad 1: Muy recomendada (dentro del rango)
    properties.push({
      id: 1,
      name: "Proyecto Ciudadela Verde",
      city: city,
      stratum: stratum,
      price: avgBudget * 0.85,
      monthlyPayment: (avgBudget * 0.85) / 180,
      ltv: 70,
      recommendation: "Muy recomendado",
      area: 65,
      type: "Apartamento",
      bedrooms: 3,
      benefits: ["Centro comercial cercano", "Transporte público", "Zonas verdes"],
    })

    // Propiedad 2: Recomendada
    properties.push({
      id: 2,
      name: "Terrazas del Norte",
      city: city,
      stratum: stratum,
      price: avgBudget,
      monthlyPayment: avgBudget / 180,
      ltv: 75,
      recommendation: "Recomendado",
      area: 72,
      type: "Apartamento",
      bedrooms: 3,
      benefits: ["Parqueadero", "Gimnasio", "Salón social"],
    })

    // Propiedad 3: Recomendada
    properties.push({
      id: 3,
      name: "Villa Campestre",
      city: city,
      stratum: Math.min(6, stratum + 1),
      price: avgBudget * 1.1,
      monthlyPayment: (avgBudget * 1.1) / 180,
      ltv: 80,
      recommendation: score >= 60 ? "Recomendado" : "Riesgoso",
      area: 80,
      type: "Casa",
      bedrooms: 4,
      benefits: ["Patio privado", "Garaje doble", "Zona BBQ"],
    })

    // Propiedad 4: En el límite superior
    properties.push({
      id: 4,
      name: "Reserva Premium",
      city: city,
      stratum: Math.min(6, stratum + 1),
      price: maxBudget * 0.95,
      monthlyPayment: (maxBudget * 0.95) / 180,
      ltv: 85,
      recommendation: score >= 70 ? "Recomendado" : "Riesgoso",
      area: 95,
      type: "Apartamento",
      bedrooms: 4,
      benefits: ["Vista panorámica", "Acabados de lujo", "Seguridad 24/7"],
    })

    return properties
  }

  const handleReset = () => {
    setFormData({
      fullName: user?.name || "",
      documentType: "CC",
      documentNumber: "",
      age: 0,
      maritalStatus: "Soltero",
      city: "Bogotá",
      stratum: 3,
      monthlyIncome: 0,
      householdIncome: 0,
      contractType: "Indefinido",
      jobSeniority: 0,
      monthlyDebts: 0,
      creditHistory: "Bueno",
      initialSavings: 0,
    })
    setErrors([])
    setCalculatedScore(null)
    setEvaluationStep(1)
  }

  const generateInsights = () => {
    const insights: Array<{ type: 'success' | 'warning' | 'error'; message: string }> = []

    // Insight 1: Edad
    if (formData.age > 0 && formData.age < 22) {
      insights.push({
        type: 'warning',
        message: 'Tu edad puede requerir demostrar mayor estabilidad laboral.'
      })
    }

    // Insight 2: DTI (Deudas)
    if (formData.monthlyIncome > 0 && formData.monthlyDebts > 0) {
      const dti = (formData.monthlyDebts / formData.monthlyIncome) * 100
      if (dti > 40) {
        insights.push({
          type: 'error',
          message: `Tu DTI es ${dti.toFixed(0)}%. Un DTI alto puede limitar tu capacidad de crédito.`
        })
      } else if (dti < 20) {
        insights.push({
          type: 'success',
          message: `Tu DTI es ${dti.toFixed(0)}%. ¡Excelente manejo de deudas!`
        })
      }
    }

    // Insight 3: Ingreso
    if (formData.monthlyIncome > 10000000) {
      insights.push({
        type: 'success',
        message: 'Tu ingreso te da acceso a propiedades en estratos altos.'
      })
    } else if (formData.monthlyIncome > 0 && formData.monthlyIncome < 2000000) {
      insights.push({
        type: 'warning',
        message: 'Tu ingreso puede limitar las opciones de vivienda disponibles.'
      })
    }

    // Insight 4: Historial crediticio
    if (formData.creditHistory === 'Bueno') {
      insights.push({
        type: 'success',
        message: 'Tu buen historial crediticio mejora tus posibilidades de aprobación.'
      })
    } else if (formData.creditHistory === 'Regular') {
      insights.push({
        type: 'warning',
        message: 'Un historial regular puede requerir garantías adicionales.'
      })
    } else if (formData.creditHistory === 'Malo') {
      insights.push({
        type: 'error',
        message: 'Tu historial crediticio puede dificultar la aprobación del crédito.'
      })
    }

    // Insight 5: Ahorro inicial
    if (formData.initialSavings > 0 && formData.monthlyIncome > 0) {
      const estimatedPropertyValue = (formData.householdIncome || formData.monthlyIncome) * 0.3 * 180
      const savingsPercentage = (formData.initialSavings / estimatedPropertyValue) * 100
      
      if (savingsPercentage < 10) {
        insights.push({
          type: 'warning',
          message: 'Tu ahorro inicial es menor al 10%. Considera ahorrar más para mejores condiciones.'
        })
      } else if (savingsPercentage >= 20) {
        insights.push({
          type: 'success',
          message: `Tu ahorro inicial supera el 20%. ¡Excelente posición financiera!`
        })
      }
    }

    return insights
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En progreso":
        return "bg-blue-100 text-blue-700"
      case "Enviada":
        return "bg-yellow-100 text-yellow-700"
      case "En revisión":
        return "bg-orange-100 text-orange-700"
      case "Pre-aprobado":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleDeleteClick = (evaluationId: string) => {
    setEvaluationToDelete(evaluationId)
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = () => {
    if (evaluationToDelete) {
      onDeleteEvaluation(evaluationToDelete)
      setShowDeleteModal(false)
      setEvaluationToDelete(null)
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteModal(false)
    setEvaluationToDelete(null)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna izquierda: Formulario */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%231E3A8A' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '60px 60px'
              }}
            />
            
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl">Evaluación de Crédito Hipotecario</CardTitle>
              <CardDescription>Completa tus datos para recibir una evaluación personalizada</CardDescription>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <div className={`flex-1 h-2 rounded-full ${evaluationStep >= 1 ? 'bg-[#1E3A8A]' : 'bg-gray-200'}`} />
                  <div className={`flex-1 h-2 rounded-full ${evaluationStep >= 2 ? 'bg-[#1E3A8A]' : 'bg-gray-200'}`} />
                  <div className="flex-1 h-2 rounded-full bg-gray-200" />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span className={evaluationStep === 1 ? 'text-[#1E3A8A] font-semibold' : ''}>Datos personales</span>
                  <span className={evaluationStep === 2 ? 'text-[#1E3A8A] font-semibold' : ''}>Datos financieros</span>
                  <span>Opciones de vivienda</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 relative z-10">
              {evaluationStep === 1 && (
                <>
                  {/* Sección: Datos personales - Paso 1 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-[#1E3A8A]">Datos Personales</h3>
                    <p className="text-sm text-muted-foreground mb-4">Esta información nos ayuda a crear tu evaluación personalizada.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nombre completo *</Label>
                        <Input
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Juan Pérez"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Tipo de documento</Label>
                        <Select
                          value={formData.documentType}
                          onValueChange={(value) => setFormData({ ...formData, documentType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                            <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                            <SelectItem value="PA">Pasaporte</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Número de documento *</Label>
                        <Input
                          value={formData.documentNumber}
                          onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                          placeholder="1234567890"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Edad *</Label>
                        <Input
                          type="number"
                          value={formData.age || ""}
                          onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) || 0 })}
                          placeholder="30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Estado civil</Label>
                        <Select
                          value={formData.maritalStatus}
                          onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Soltero">Soltero/a</SelectItem>
                            <SelectItem value="Casado">Casado/a</SelectItem>
                            <SelectItem value="Unión libre">Unión libre</SelectItem>
                            <SelectItem value="Divorciado">Divorciado/a</SelectItem>
                            <SelectItem value="Viudo">Viudo/a</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Ciudad</Label>
                        <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Bogotá">Bogotá</SelectItem>
                            <SelectItem value="Medellín">Medellín</SelectItem>
                            <SelectItem value="Cali">Cali</SelectItem>
                            <SelectItem value="Barranquilla">Barranquilla</SelectItem>
                            <SelectItem value="Cartagena">Cartagena</SelectItem>
                            <SelectItem value="Bucaramanga">Bucaramanga</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Estrato</Label>
                        <Select
                          value={formData.stratum.toString()}
                          onValueChange={(value) => setFormData({ ...formData, stratum: Number.parseInt(value) })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="6">6</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Errores para paso 1 */}
                  {errors.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-md p-4">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="text-red-900 font-semibold">Campos requeridos:</p>
                          <ul className="list-disc list-inside text-red-700 text-sm mt-1">
                            {errors.map((error, idx) => (
                              <li key={idx}>{error}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Botones paso 1 */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button onClick={() => setCurrentView("login")} variant="outline" className="flex-1">
                      Cancelar
                    </Button>
                    <Button onClick={handleContinueToStep2} className="flex-1 bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white">
                      Continuar a datos financieros
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </>
              )}

              {evaluationStep === 2 && (
                <>
                  {/* Sección: Datos financieros - Paso 2 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-[#1E3A8A]">Datos Financieros</h3>
                    <p className="text-sm text-muted-foreground mb-4">Esta información nos ayuda a calcular tu capacidad de endeudamiento.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Ingreso mensual neto (COP) *</Label>
                        <Input
                          type="number"
                          value={formData.monthlyIncome || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, monthlyIncome: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="3000000"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Ingreso mensual del hogar (COP) *</Label>
                        <Input
                          type="number"
                          value={formData.householdIncome || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, householdIncome: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="5000000"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Tipo de contrato laboral</Label>
                        <Select
                          value={formData.contractType}
                          onValueChange={(value) => setFormData({ ...formData, contractType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Indefinido">Indefinido</SelectItem>
                            <SelectItem value="Fijo">Término fijo</SelectItem>
                            <SelectItem value="Prestación de servicios">Prestación de servicios</SelectItem>
                            <SelectItem value="Independiente">Independiente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Antigüedad laboral (meses)</Label>
                        <Input
                          type="number"
                          value={formData.jobSeniority || ""}
                          onChange={(e) => setFormData({ ...formData, jobSeniority: Number.parseInt(e.target.value) || 0 })}
                          placeholder="24"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Deudas mensuales aproximadas (COP)</Label>
                        <Input
                          type="number"
                          value={formData.monthlyDebts || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, monthlyDebts: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="500000"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Historial crediticio</Label>
                        <Select
                          value={formData.creditHistory}
                          onValueChange={(value) => setFormData({ ...formData, creditHistory: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Bueno">Bueno</SelectItem>
                            <SelectItem value="Regular">Regular</SelectItem>
                            <SelectItem value="Malo">Malo</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>Ahorro inicial disponible (COP)</Label>
                        <Input
                          type="number"
                          value={formData.initialSavings || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, initialSavings: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="20000000"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Errores para paso 2 */}
                  {errors.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-md p-4">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="text-red-900 font-semibold">Campos requeridos:</p>
                          <ul className="list-disc list-inside text-red-700 text-sm mt-1">
                            {errors.map((error, idx) => (
                              <li key={idx}>{error}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Botones paso 2 */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button onClick={handleBackToStep1} variant="outline" className="flex-1">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Volver
                    </Button>
                    <Button onClick={calculateEvaluation} className="flex-1 bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white">
                      <Calculator className="h-4 w-4 mr-2" />
                      Calcular perfil y ver opciones de vivienda
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Insights de tu perfil</CardTitle>
              <CardDescription>Recomendaciones personalizadas en tiempo real</CardDescription>
            </CardHeader>
            <CardContent>
              {generateInsights().length > 0 ? (
                <ul className="space-y-3">
                  {generateInsights().map((insight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      {insight.type === 'success' && (
                        <CheckCircle className="h-5 w-5 text-[#4ADE80] mt-0.5 flex-shrink-0" />
                      )}
                      {insight.type === 'warning' && (
                        <AlertCircle className="h-5 w-5 text-[#FBBF24] mt-0.5 flex-shrink-0" />
                      )}
                      {insight.type === 'error' && (
                        <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                      )}
                      <span className="text-sm">{insight.message}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-4">
                  <TrendingUp className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Completa el formulario para ver insights personalizados
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Cards de resumen */}
        <div className="space-y-4 lg:min-h-[800px]">
          {/* Card: Tu Perfil */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tu Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Nombre</p>
                <p className="font-semibold">{formData.fullName || "Sin completar"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ciudad</p>
                <p className="font-semibold">{formData.city}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estrato</p>
                <p className="font-semibold">{formData.stratum}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ingreso mensual</p>
                <p className="font-semibold">
                  {formData.monthlyIncome > 0 ? `$${formData.monthlyIncome.toLocaleString("es-CO")}` : "Sin completar"}
                </p>
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Completitud del perfil</span>
                  <span className="font-semibold">{calculateCompleteness()}%</span>
                </div>
                <Progress value={calculateCompleteness()} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Card: Score Casa Fácil */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Score Casa Fácil</CardTitle>
            </CardHeader>
            <CardContent>
              {calculatedScore !== null ? (
                <div className="text-center space-y-2">
                  <div
                    className={`text-5xl font-bold ${
                      calculatedScore >= 70
                        ? "text-[#4ADE80]"
                        : calculatedScore >= 50
                          ? "text-[#FBBF24]"
                          : "text-red-500"
                    }`}
                  >
                    {calculatedScore}
                  </div>
                  <p className="text-sm text-muted-foreground">de 100 puntos</p>
                  <div
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                      calculatedScore >= 70
                        ? "bg-green-100 text-green-700"
                        : calculatedScore >= 50
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {calculatedScore >= 70 ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                    {calculatedScore >= 70 ? "Excelente" : calculatedScore >= 50 ? "Bueno" : "Mejorable"}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Aún no has calculado tu score</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Evaluaciones guardadas</CardTitle>
              <CardDescription>Accede a tus evaluaciones anteriores</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {evaluations.length === 0 ? (
                <div className="text-center py-4">
                  <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No tienes evaluaciones guardadas</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {evaluations.map((evaluation, index) => (
                    <Card key={evaluation.id} className="p-3 cursor-pointer hover:shadow-md transition-shadow relative">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 h-6 w-6 p-0 hover:bg-red-50 hover:text-red-600"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteClick(evaluation.id)
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>

                      <div className="space-y-2 pr-6">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-sm">Evaluación #{index + 1}</h4>
                          <Badge className={getStatusColor(evaluation.status)}>
                            {evaluation.status}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>Ingresos: ${evaluation.evaluationData.monthlyIncome.toLocaleString("es-CO")}</p>
                          {evaluation.results && (
                            <p>Score: {evaluation.results.score} | Riesgo: {evaluation.results.riskLevel}</p>
                          )}
                        </div>
                        <Button 
                          onClick={() => {
                            onLoadEvaluation(evaluation.id)
                            setCurrentView("dashboard")
                          }}
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          {evaluation.status === "En progreso" ? "Continuar" : "Ver"}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
              
              <Button 
                onClick={onCreateNewEvaluation}
                className="w-full bg-[#4ADE80] hover:bg-[#3BC76E] text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Crear nueva evaluación
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar evaluación</DialogTitle>
            <DialogDescription>
              ¿Seguro que deseas eliminar esta evaluación? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={handleCancelDelete}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
