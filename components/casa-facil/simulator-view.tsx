import { useState } from 'react'
import { View, User } from '@/app/page'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Calculator, TrendingUp, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'

interface SimulatorViewProps {
  user: User | null
  setCurrentView: (view: View) => void
}

// Propiedades simuladas para el simulador
const mockProperties = [
  {
    id: 1,
    name: 'Ciudadela Verde',
    city: 'Bogotá',
    price: 180000000,
    stratum: 3,
    type: 'Apartamento',
    area: 65,
    bedrooms: 3
  },
  {
    id: 2,
    name: 'Terrazas del Norte',
    city: 'Bogotá',
    price: 250000000,
    stratum: 4,
    type: 'Apartamento',
    area: 72,
    bedrooms: 3
  },
  {
    id: 3,
    name: 'Villa Campestre',
    city: 'Medellín',
    price: 320000000,
    stratum: 4,
    type: 'Casa',
    area: 95,
    bedrooms: 4
  },
  {
    id: 4,
    name: 'Reserva Premium',
    city: 'Bogotá',
    price: 450000000,
    stratum: 5,
    type: 'Apartamento',
    area: 110,
    bedrooms: 4
  },
  {
    id: 5,
    name: 'Portal del Sol',
    city: 'Cali',
    price: 160000000,
    stratum: 3,
    type: 'Apartamento',
    area: 58,
    bedrooms: 2
  },
  {
    id: 6,
    name: 'Hacienda Real',
    city: 'Medellín',
    price: 380000000,
    stratum: 5,
    type: 'Casa',
    area: 120,
    bedrooms: 5
  },
]

export default function SimulatorView({ user, setCurrentView }: SimulatorViewProps) {
  // Filtros
  const [filterCity, setFilterCity] = useState<string>('Todas')
  const [filterMaxPrice, setFilterMaxPrice] = useState<number>(500000000)
  const [filterType, setFilterType] = useState<string>('Todos')
  const [filterStratum, setFilterStratum] = useState<string>('Todos')

  // Parámetros del simulador
  const [maxValue, setMaxValue] = useState<number>(250000000)
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20)
  const [term, setTerm] = useState<number>(15)
  const [interestRate, setInterestRate] = useState<number>(11.5)

  // Resultados calculados
  const downPaymentValue = maxValue * (downPaymentPercent / 100)
  const financedAmount = maxValue - downPaymentValue
  const monthlyRate = interestRate / 100 / 12
  const totalPayments = term * 12
  const monthlyPayment = financedAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1)

  // Calcular DTI proyectado (asumiendo ingreso de ejemplo)
  const assumedIncome = 5000000 // Esto debería venir del perfil del usuario
  const dti = (monthlyPayment / assumedIncome) * 100

  // Determinar nivel de riesgo
  const getRiskLevel = () => {
    if (dti < 30) return { level: 'Bajo', color: 'text-[#4ADE80]', bgColor: 'bg-green-100 text-green-700' }
    if (dti < 40) return { level: 'Medio', color: 'text-[#FBBF24]', bgColor: 'bg-yellow-100 text-yellow-700' }
    return { level: 'Alto', color: 'text-red-500', bgColor: 'bg-red-100 text-red-700' }
  }

  const riskInfo = getRiskLevel()

  // Filtrar propiedades
  const filteredProperties = mockProperties.filter(property => {
    if (filterCity !== 'Todas' && property.city !== filterCity) return false
    if (property.price > filterMaxPrice) return false
    if (filterType !== 'Todos' && property.type !== filterType) return false
    if (filterStratum !== 'Todos' && property.stratum !== parseInt(filterStratum)) return false
    return true
  })

  // Función para calcular LTV
  const calculateLTV = (price: number) => {
    return ((financedAmount / price) * 100).toFixed(0)
  }

  // Función para determinar si una propiedad es viable
  const getPropertyViability = (price: number) => {
    if (price <= maxValue * 0.9) return { text: 'Viable', color: 'bg-green-100 text-green-700' }
    if (price <= maxValue) return { text: 'Ajustado', color: 'bg-blue-100 text-blue-700' }
    return { text: 'Riesgoso', color: 'bg-red-100 text-red-700' }
  }

  const handleApplyFilters = () => {
    // Los filtros ya se aplican en tiempo real, pero este botón puede servir
    // para trigger una actualización visual o mensaje de confirmación
    console.log('[v0] Filtros aplicados')
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1E3A8A]">Simulador Hipotecario</h1>
          <p className="text-muted-foreground mt-1">
            Calcula tu cuota mensual y encuentra propiedades que se ajusten a tu presupuesto
          </p>
        </div>
        <Button
          onClick={() => setCurrentView('results')}
          variant="outline"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a resultados
        </Button>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros de búsqueda</CardTitle>
          <CardDescription>Personaliza tu búsqueda de propiedades</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Ciudad</Label>
              <Select value={filterCity} onValueChange={setFilterCity}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todas">Todas</SelectItem>
                  <SelectItem value="Bogotá">Bogotá</SelectItem>
                  <SelectItem value="Medellín">Medellín</SelectItem>
                  <SelectItem value="Cali">Cali</SelectItem>
                  <SelectItem value="Barranquilla">Barranquilla</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Precio máximo (COP)</Label>
              <Input
                type="number"
                value={filterMaxPrice}
                onChange={(e) => setFilterMaxPrice(parseFloat(e.target.value) || 0)}
                placeholder="500000000"
              />
            </div>

            <div className="space-y-2">
              <Label>Tipo de vivienda</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  <SelectItem value="Apartamento">Apartamento</SelectItem>
                  <SelectItem value="Casa">Casa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Estrato</Label>
              <Select value={filterStratum} onValueChange={setFilterStratum}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4">
            <Button onClick={handleApplyFilters} className="bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white">
              Aplicar filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna izquierda: Parámetros y resultados */}
        <div className="space-y-6">
          {/* Parámetros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Parámetros del crédito
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Valor máximo de vivienda (COP)</Label>
                <Input
                  type="number"
                  value={maxValue}
                  onChange={(e) => setMaxValue(parseFloat(e.target.value) || 0)}
                  placeholder="250000000"
                />
              </div>

              <div className="space-y-2">
                <Label>Enganche (%)</Label>
                <Input
                  type="number"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(parseFloat(e.target.value) || 0)}
                  placeholder="20"
                />
                <p className="text-xs text-muted-foreground">
                  Valor: ${downPaymentValue.toLocaleString('es-CO')} COP
                </p>
              </div>

              <div className="space-y-2">
                <Label>Plazo (años)</Label>
                <Input
                  type="number"
                  value={term}
                  onChange={(e) => setTerm(parseInt(e.target.value) || 0)}
                  placeholder="15"
                />
              </div>

              <div className="space-y-2">
                <Label>Tasa EA (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                  placeholder="11.5"
                />
              </div>
            </CardContent>
          </Card>

          {/* Resultados */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Resultados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Monto financiado</p>
                <p className="text-2xl font-bold text-[#1E3A8A]">
                  ${financedAmount.toLocaleString('es-CO')}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Cuota mensual estimada</p>
                <p className="text-3xl font-bold text-[#1E3A8A]">
                  ${monthlyPayment.toLocaleString('es-CO', { maximumFractionDigits: 0 })}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">DTI proyectado</p>
                <p className={`text-2xl font-bold ${riskInfo.color}`}>
                  {dti.toFixed(1)}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Relación deuda/ingreso (asumiendo ingreso de ${assumedIncome.toLocaleString('es-CO')})
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Indicador de riesgo</p>
                <Badge className={riskInfo.bgColor}>
                  {riskInfo.level === 'Bajo' && <CheckCircle className="h-4 w-4 mr-1" />}
                  {riskInfo.level === 'Alto' && <AlertCircle className="h-4 w-4 mr-1" />}
                  {riskInfo.level === 'Medio' && <AlertCircle className="h-4 w-4 mr-1" />}
                  Riesgo {riskInfo.level}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Tabla de propiedades */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Propiedades disponibles</CardTitle>
                <Badge variant="outline">{filteredProperties.length} resultados</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredProperties.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No se encontraron propiedades con los filtros seleccionados
                  </div>
                ) : (
                  filteredProperties.map((property) => {
                    const viability = getPropertyViability(property.price)
                    const ltv = calculateLTV(property.price)
                    const propertyMonthlyPayment = (property.price - downPaymentValue) * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1)

                    return (
                      <Card key={property.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-bold text-lg">{property.name}</h3>
                              <p className="text-sm text-muted-foreground">{property.city}</p>
                            </div>
                            <Badge className={viability.color}>
                              {viability.text}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Precio</p>
                              <p className="font-semibold">
                                ${(property.price / 1000000).toFixed(0)}M
                              </p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">Cuota estimada</p>
                              <p className="font-semibold">
                                ${(propertyMonthlyPayment / 1000).toFixed(0)}K
                              </p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">LTV</p>
                              <p className="font-semibold">{ltv}%</p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">Área</p>
                              <p className="font-semibold">{property.area} m²</p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">Tipo</p>
                              <p className="font-semibold">{property.type}</p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">Habitaciones</p>
                              <p className="font-semibold">{property.bedrooms}</p>
                            </div>

                            <div>
                              <p className="text-muted-foreground">Estrato</p>
                              <p className="font-semibold">{property.stratum}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
