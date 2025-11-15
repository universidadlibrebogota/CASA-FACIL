import { useState } from 'react'
import { View, Results, Property } from '@/app/page'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { TrendingUp, MapPin, Home, DollarSign, CheckCircle, AlertCircle, Calculator, Edit } from 'lucide-react'

interface ResultsViewProps {
  results: Results | null
  setCurrentView: (view: View) => void
  setApplicationStatus: (status: string) => void
}

export default function ResultsView({ results, setCurrentView, setApplicationStatus }: ResultsViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [showApplicationSuccess, setShowApplicationSuccess] = useState(false)

  if (!results) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No hay resultados disponibles. Por favor completa la evaluación primero.</p>
            <Button
              onClick={() => setCurrentView('dashboard')}
              className="mt-4 bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white"
            >
              Ir al formulario
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Función para determinar el color del score
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-[#4ADE80]'
    if (score >= 50) return 'text-[#FBBF24]'
    return 'text-red-500'
  }

  // Función para determinar el color del riesgo
  const getRiskColor = (risk: string) => {
    if (risk === 'Bajo') return 'bg-green-100 text-green-700'
    if (risk === 'Medio') return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  // Función para determinar el color de la recomendación
  const getRecommendationColor = (recommendation: string) => {
    if (recommendation === 'Muy recomendado') return 'bg-green-100 text-green-700'
    if (recommendation === 'Recomendado') return 'bg-blue-100 text-blue-700'
    return 'bg-red-100 text-red-700'
  }

  const handleInitiateApplication = () => {
    setApplicationStatus('Enviada')
    setShowApplicationSuccess(true)
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Resumen del perfil */}
      <Card className="border-2 border-[#1E3A8A]">
        <CardHeader className="bg-gradient-to-r from-[#1E3A8A] to-[#2D4BA8] text-white">
          <CardTitle className="text-2xl">Resumen de tu Perfil Crediticio</CardTitle>
          <CardDescription className="text-gray-200">
            Basado en la información que proporcionaste
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Score Casa Fácil</p>
              <div className={`text-4xl font-bold ${getScoreColor(results.score)}`}>
                {results.score}
              </div>
              <p className="text-xs text-muted-foreground mt-1">de 100 puntos</p>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Presupuesto estimado</p>
              <div className="text-2xl font-bold text-[#1E3A8A]">
                ${(results.minBudget / 1000000).toFixed(0)}M - ${(results.maxBudget / 1000000).toFixed(0)}M
              </div>
              <p className="text-xs text-muted-foreground mt-1">Rango de vivienda</p>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Nivel de riesgo</p>
              <Badge className={`text-base px-4 py-1 ${getRiskColor(results.riskLevel)}`}>
                {results.riskLevel}
              </Badge>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Estrato objetivo</p>
              <div className="text-4xl font-bold text-[#1E3A8A]">
                {results.recommendedStratum}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Recomendado</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Propiedades recomendadas */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-[#1E3A8A]">Propiedades Recomendadas</h2>
          <Badge variant="outline" className="text-base">
            {results.properties.length} opciones
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.properties.map((property) => (
            <Card key={property.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{property.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {property.city} - Estrato {property.stratum}
                    </CardDescription>
                  </div>
                  <Badge className={getRecommendationColor(property.recommendation)}>
                    {property.recommendation}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Precio</p>
                    <p className="font-bold text-lg text-[#1E3A8A]">
                      ${(property.price / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">Cuota mensual</p>
                    <p className="font-bold text-lg text-[#1E3A8A]">
                      ${(property.monthlyPayment / 1000).toFixed(0)}K
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">LTV</p>
                    <p className="font-semibold">{property.ltv}%</p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">Tipo</p>
                    <p className="font-semibold">{property.type}</p>
                  </div>
                </div>
                
                <Button
                  onClick={() => setSelectedProperty(property)}
                  variant="outline"
                  className="w-full"
                >
                  Ver detalles
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Botones de acción */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => setCurrentView('dashboard')}
              variant="outline"
              className="flex-1"
            >
              <Edit className="h-4 w-4 mr-2" />
              Modificar mis datos
            </Button>
            
            <Button
              onClick={() => setCurrentView('simulator')}
              variant="outline"
              className="flex-1"
            >
              <Calculator className="h-4 w-4 mr-2" />
              Ir al simulador hipotecario
            </Button>
            
            <Button
              onClick={handleInitiateApplication}
              className="flex-1 bg-[#4ADE80] hover:bg-[#3BC570] text-white"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Iniciar solicitud de crédito
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal de detalles de propiedad */}
      <Dialog open={selectedProperty !== null} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProperty?.name}</DialogTitle>
            <DialogDescription className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {selectedProperty?.city} - Estrato {selectedProperty?.stratum}
            </DialogDescription>
          </DialogHeader>
          
          {selectedProperty && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Precio</p>
                  <p className="text-2xl font-bold text-[#1E3A8A]">
                    ${(selectedProperty.price / 1000000).toFixed(1)} millones
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Cuota mensual estimada</p>
                  <p className="text-2xl font-bold text-[#1E3A8A]">
                    ${(selectedProperty.monthlyPayment / 1000).toFixed(0)}K
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Área</p>
                  <p className="text-lg font-semibold">{selectedProperty.area} m²</p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Tipo de vivienda</p>
                  <p className="text-lg font-semibold">{selectedProperty.type}</p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Habitaciones</p>
                  <p className="text-lg font-semibold">{selectedProperty.bedrooms}</p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">LTV</p>
                  <p className="text-lg font-semibold">{selectedProperty.ltv}%</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">Beneficios cercanos</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProperty.benefits.map((benefit, idx) => (
                    <Badge key={idx} variant="secondary">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-md">
                {selectedProperty.recommendation === 'Muy recomendado' || selectedProperty.recommendation === 'Recomendado' ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-[#4ADE80]" />
                    <p className="text-sm">
                      Esta propiedad se ajusta muy bien a tu perfil crediticio.
                    </p>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-5 w-5 text-[#FBBF24]" />
                    <p className="text-sm">
                      Esta propiedad podría representar un mayor riesgo financiero para ti.
                    </p>
                  </>
                )}
              </div>
              
              <div className="flex justify-end gap-2">
                <Button
                  onClick={() => setSelectedProperty(null)}
                  variant="outline"
                >
                  Cerrar
                </Button>
                <Button
                  onClick={() => {
                    setSelectedProperty(null)
                    handleInitiateApplication()
                  }}
                  className="bg-[#4ADE80] hover:bg-[#3BC570] text-white"
                >
                  Solicitar esta propiedad
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de solicitud exitosa */}
      <Dialog open={showApplicationSuccess} onOpenChange={setShowApplicationSuccess}>
        <DialogContent>
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="bg-[#4ADE80] p-4 rounded-full">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            </div>
            <DialogTitle className="text-2xl text-center">¡Solicitud enviada!</DialogTitle>
            <DialogDescription className="text-center pt-2">
              Tu solicitud de crédito ha sido enviada exitosamente. Pronto recibirás noticias sobre el estado de tu proceso.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col gap-2 pt-4">
            <Button
              onClick={() => {
                setShowApplicationSuccess(false)
                setCurrentView('tracking')
              }}
              className="bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white"
            >
              Ver seguimiento
            </Button>
            <Button
              onClick={() => setShowApplicationSuccess(false)}
              variant="outline"
            >
              Cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
