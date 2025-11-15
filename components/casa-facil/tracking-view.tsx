import { useState } from 'react'
import { View, SavedEvaluation } from '@/app/page'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Circle, Clock, FileText, Upload, Edit, Plus, Eye, Trash2 } from 'lucide-react'

interface TrackingViewProps {
  applicationStatus: string
  setCurrentView: (view: View) => void
  evaluations: SavedEvaluation[]
  onCreateNewEvaluation: () => void
  onLoadEvaluation: (id: string) => void
  onDeleteEvaluation: (id: string) => void
}

export default function TrackingView({ 
  applicationStatus, 
  setCurrentView,
  evaluations,
  onCreateNewEvaluation,
  onLoadEvaluation,
  onDeleteEvaluation,
}: TrackingViewProps) {
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [evaluationToDelete, setEvaluationToDelete] = useState<string | null>(null)

  // Determinar el paso actual según el estado
  const getCurrentStep = () => {
    if (applicationStatus === 'pending') return 0
    if (applicationStatus === 'Enviada') return 1
    if (applicationStatus === 'En revisión') return 2
    if (applicationStatus === 'Pre-aprobado') return 3
    return 1
  }

  const currentStep = getCurrentStep()

  const steps = [
    { id: 1, name: 'Solicitud enviada', description: 'Tu solicitud ha sido recibida' },
    { id: 2, name: 'En revisión', description: 'Estamos evaluando tu información' },
    { id: 3, name: 'Pre-aprobado', description: 'Tu crédito ha sido pre-aprobado' },
  ]

  // Función para simular la carga de documentos
  const handleSimulateUpload = () => {
    if (selectedFiles.length === 0) {
      alert('Por favor selecciona al menos un archivo')
      return
    }

    setUploadSuccess(true)
    setTimeout(() => {
      setShowUploadModal(false)
      setUploadSuccess(false)
      setSelectedFiles([])
    }, 2000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileNames = Array.from(e.target.files).map(file => file.name)
      setSelectedFiles(fileNames)
    }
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
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-3xl font-bold text-[#1E3A8A]">Seguimiento de Solicitud</h1>
        <p className="text-muted-foreground mt-1">
          Revisa el estado actual de tu solicitud de crédito hipotecario
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal: Timeline */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Estado de la solicitud</CardTitle>
              <CardDescription>
                {applicationStatus === 'pending' 
                  ? 'Aún no has iniciado una solicitud' 
                  : `Estado actual: ${applicationStatus}`}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              {applicationStatus === 'pending' ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    No tienes solicitudes activas en este momento
                  </p>
                  <Button
                    onClick={() => setCurrentView('dashboard')}
                    className="bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white"
                  >
                    Iniciar evaluación
                  </Button>
                </div>
              ) : (
                <div className="space-y-8 py-4">
                  {steps.map((step, index) => {
                    const isCompleted = index < currentStep
                    const isCurrent = index === currentStep - 1
                    const isPending = index > currentStep - 1

                    return (
                      <div key={step.id} className="flex gap-4">
                        {/* Indicador visual */}
                        <div className="flex flex-col items-center">
                          <div className={`rounded-full p-2 ${
                            isCompleted ? 'bg-[#4ADE80]' : 
                            isCurrent ? 'bg-[#1E3A8A]' : 
                            'bg-gray-300'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle className="h-6 w-6 text-white" />
                            ) : isCurrent ? (
                              <Clock className="h-6 w-6 text-white" />
                            ) : (
                              <Circle className="h-6 w-6 text-white" />
                            )}
                          </div>
                          {index < steps.length - 1 && (
                            <div className={`w-0.5 h-16 ${
                              isCompleted ? 'bg-[#4ADE80]' : 'bg-gray-300'
                            }`} />
                          )}
                        </div>

                        {/* Contenido del paso */}
                        <div className="flex-1 pb-8">
                          <h3 className={`font-semibold text-lg ${
                            isCurrent ? 'text-[#1E3A8A]' : 
                            isPending ? 'text-gray-400' : 
                            'text-gray-700'
                          }`}>
                            {step.name}
                          </h3>
                          <p className={`text-sm ${
                            isPending ? 'text-gray-400' : 'text-muted-foreground'
                          }`}>
                            {step.description}
                          </p>
                          
                          {isCurrent && (
                            <div className="mt-2 p-3 bg-blue-50 rounded-md">
                              <p className="text-sm text-blue-900">
                                <strong>Estado actual:</strong> Estamos trabajando en tu solicitud. 
                                Te notificaremos sobre cualquier actualización.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Columna lateral: Cards de información */}
        <div className="space-y-4">
          {/* Próximo paso */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Próximo paso</CardTitle>
            </CardHeader>
            <CardContent>
              {applicationStatus === 'pending' ? (
                <p className="text-sm text-muted-foreground">
                  Completa tu evaluación para iniciar el proceso de solicitud.
                </p>
              ) : applicationStatus === 'Enviada' ? (
                <p className="text-sm text-muted-foreground">
                  Nuestro equipo está revisando tu información inicial. 
                  Asegúrate de tener tus documentos listos.
                </p>
              ) : applicationStatus === 'En revisión' ? (
                <p className="text-sm text-muted-foreground">
                  Estamos evaluando tu capacidad de pago y verificando tu información. 
                  Pronto recibirás una respuesta.
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  ¡Felicitaciones! Tu crédito ha sido pre-aprobado. 
                  Un asesor se pondrá en contacto contigo.
                </p>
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

          {/* Acciones rápidas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Acciones rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                onClick={() => setShowUploadModal(true)}
                variant="outline"
                className="w-full justify-start"
              >
                <Upload className="h-4 w-4 mr-2" />
                Subir documentos
              </Button>
              
              <Button
                onClick={() => setCurrentView('dashboard')}
                variant="outline"
                className="w-full justify-start"
              >
                <Edit className="h-4 w-4 mr-2" />
                Editar perfil
              </Button>
            </CardContent>
          </Card>

          {/* Información de contacto */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">¿Necesitas ayuda?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Nuestro equipo de soporte está disponible para ayudarte.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> soporte@casafacil.com.co</p>
                <p><strong>Teléfono:</strong> +57 (601) 234-5678</p>
                <p><strong>Horario:</strong> Lun-Vie 8:00 AM - 6:00 PM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal de subir documentos */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Subir documentos</DialogTitle>
            <DialogDescription>
              Adjunta los documentos requeridos para tu solicitud de crédito
            </DialogDescription>
          </DialogHeader>

          {uploadSuccess ? (
            <div className="text-center py-8">
              <div className="flex justify-center mb-4">
                <div className="bg-[#4ADE80] p-4 rounded-full">
                  <CheckCircle className="h-12 w-12 text-white" />
                </div>
              </div>
              <p className="font-semibold text-lg">¡Documentos enviados!</p>
              <p className="text-sm text-muted-foreground mt-2">
                Tus documentos han sido recibidos exitosamente
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Documentos requeridos:</Label>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>Cédula de ciudadanía (ambos lados)</li>
                  <li>Certificado laboral o RUT</li>
                  <li>Últimos 3 desprendibles de pago</li>
                  <li>Extractos bancarios (3 meses)</li>
                </ul>
              </div>

              <div className="space-y-2">
                <Label htmlFor="documents">Seleccionar archivos</Label>
                <Input
                  id="documents"
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                {selectedFiles.length > 0 && (
                  <div className="text-sm text-muted-foreground">
                    <p className="font-semibold">Archivos seleccionados:</p>
                    <ul className="list-disc list-inside">
                      {selectedFiles.map((file, idx) => (
                        <li key={idx}>{file}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowUploadModal(false)
                    setSelectedFiles([])
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSimulateUpload}
                  className="bg-[#1E3A8A] hover:bg-[#2D4BA8] text-white"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Simular envío
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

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
