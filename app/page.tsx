"use client"

import { useState } from "react"
import LoginView from "@/components/casa-facil/login-view"
import RegisterView from "@/components/casa-facil/register-view"
import ForgotPasswordView from "@/components/casa-facil/forgot-password-view"
import DashboardView from "@/components/casa-facil/dashboard-view"
import ResultsView from "@/components/casa-facil/results-view"
import SimulatorView from "@/components/casa-facil/simulator-view"
import TrackingView from "@/components/casa-facil/tracking-view"
import Header from "@/components/casa-facil/header"
import Footer from "@/components/casa-facil/footer"

// Tipos de estado global
export type View = "login" | "register" | "forgotPassword" | "dashboard" | "results" | "simulator" | "tracking"

export interface User {
  name: string
  email: string
}

export interface EvaluationData {
  // Datos personales
  fullName: string
  documentType: string
  documentNumber: string
  age: number
  maritalStatus: string
  city: string
  stratum: number

  // Datos financieros
  monthlyIncome: number
  householdIncome: number
  contractType: string
  jobSeniority: number
  monthlyDebts: number
  creditHistory: string
  initialSavings: number
}

export interface Results {
  score: number
  minBudget: number
  maxBudget: number
  riskLevel: string
  recommendedStratum: number
  properties: Property[]
}

export interface Property {
  id: number
  name: string
  city: string
  stratum: number
  price: number
  monthlyPayment: number
  ltv: number
  recommendation: string
  area: number
  type: string
  bedrooms: number
  benefits: string[]
}

export interface SavedEvaluation {
  id: string
  evaluationData: EvaluationData
  results: Results | null
  status: string
  createdAt: Date
  updatedAt: Date
}

export default function CasaFacilApp() {
  // Estado global de la aplicación
  const [currentView, setCurrentView] = useState<View>("login")
  const [user, setUser] = useState<User | null>(null)
  const [evaluationData, setEvaluationData] = useState<EvaluationData | null>(null)
  const [results, setResults] = useState<Results | null>(null)
  const [applicationStatus, setApplicationStatus] = useState<string>("pending")
  
  const [evaluations, setEvaluations] = useState<SavedEvaluation[]>([])
  const [currentEvaluationId, setCurrentEvaluationId] = useState<string | null>(null)

  const handleCreateNewEvaluation = () => {
    const newEvaluation: SavedEvaluation = {
      id: `eval-${Date.now()}`,
      evaluationData: {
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
      results: null,
      status: "En progreso",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setEvaluations([...evaluations, newEvaluation])
    setCurrentEvaluationId(newEvaluation.id)
    setEvaluationData(newEvaluation.evaluationData)
    setResults(null)
    setApplicationStatus("pending")
    setCurrentView("dashboard")
  }

  const handleLoadEvaluation = (evaluationId: string) => {
    const evaluation = evaluations.find(e => e.id === evaluationId)
    if (evaluation) {
      setCurrentEvaluationId(evaluationId)
      setEvaluationData(evaluation.evaluationData)
      setResults(evaluation.results)
      setApplicationStatus(evaluation.status)
    }
  }

  const handleSaveEvaluation = (data: EvaluationData, resultsData: Results | null, status: string) => {
    if (currentEvaluationId) {
      // Update existing evaluation
      setEvaluations(evaluations.map(e => 
        e.id === currentEvaluationId 
          ? { ...e, evaluationData: data, results: resultsData, status, updatedAt: new Date() }
          : e
      ))
    } else {
      // Create new evaluation if none exists
      const newEvaluation: SavedEvaluation = {
        id: `eval-${Date.now()}`,
        evaluationData: data,
        results: resultsData,
        status,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setEvaluations([...evaluations, newEvaluation])
      setCurrentEvaluationId(newEvaluation.id)
    }
  }

  // Función para cerrar sesión
  const handleLogout = () => {
    setUser(null)
    setEvaluationData(null)
    setResults(null)
    setApplicationStatus("pending")
    setEvaluations([])
    setCurrentEvaluationId(null)
    setCurrentView("login")
  }

  const handleDeleteEvaluation = (evaluationId: string) => {
    // Remove the evaluation from the array
    setEvaluations(evaluations.filter(e => e.id !== evaluationId))
    
    // If the deleted evaluation was the currently loaded one, reset everything
    if (currentEvaluationId === evaluationId) {
      setCurrentEvaluationId(null)
      setEvaluationData(null)
      setResults(null)
      setApplicationStatus("pending")
      setCurrentView("dashboard")
      alert("Evaluación eliminada.")
    }
  }

  // Determinar si mostrar header y footer
  const showHeader = currentView !== "login" && currentView !== "register" && currentView !== "forgotPassword"

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {showHeader && <Header currentView={currentView} setCurrentView={setCurrentView} onLogout={handleLogout} />}

      <main className="flex-1">
        {currentView === "login" && <LoginView setCurrentView={setCurrentView} setUser={setUser} />}

        {currentView === "register" && <RegisterView setCurrentView={setCurrentView} setUser={setUser} />}

        {currentView === "forgotPassword" && <ForgotPasswordView setCurrentView={setCurrentView} />}

        {currentView === "dashboard" && (
          <DashboardView
            user={user}
            evaluationData={evaluationData}
            setEvaluationData={setEvaluationData}
            setResults={setResults}
            setCurrentView={setCurrentView}
            evaluations={evaluations}
            onCreateNewEvaluation={handleCreateNewEvaluation}
            onLoadEvaluation={handleLoadEvaluation}
            onSaveEvaluation={handleSaveEvaluation}
            onDeleteEvaluation={handleDeleteEvaluation}
          />
        )}

        {currentView === "results" && (
          <ResultsView results={results} setCurrentView={setCurrentView} setApplicationStatus={setApplicationStatus} />
        )}

        {currentView === "simulator" && <SimulatorView user={user} setCurrentView={setCurrentView} />}

        {currentView === "tracking" && (
          <TrackingView 
            applicationStatus={applicationStatus} 
            setCurrentView={setCurrentView}
            evaluations={evaluations}
            onCreateNewEvaluation={handleCreateNewEvaluation}
            onLoadEvaluation={handleLoadEvaluation}
            onDeleteEvaluation={handleDeleteEvaluation}
          />
        )}
      </main>

      <Footer setCurrentView={setCurrentView} />
    </div>
  )
}
