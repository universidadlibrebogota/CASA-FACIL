"use client"

import type { View } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface FooterProps {
  setCurrentView: (view: View) => void
}

export default function Footer({ setCurrentView }: FooterProps) {
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState({ title: "", content: "" })

  const handleLinkClick = (title: string, content: string) => {
    setModalContent({ title, content })
    setShowModal(true)
  }

  return (
    <>
      <footer className="bg-[#1E3A8A] text-white mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Columna 1: Información de la empresa */}
            <div>
              <h3 className="text-xl font-bold mb-4">Casa Fácil S.A.S.</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Plataforma de simulación y acompañamiento para crédito hipotecario en Colombia.
              </p>
            </div>

            {/* Columna 2: Enlaces */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() =>
                      handleLinkClick(
                        "Sobre nosotros",
                        "Casa Fácil es la plataforma líder en Colombia para evaluación y simulación de créditos hipotecarios. Ayudamos a miles de familias a cumplir el sueño de la casa propia.",
                      )
                    }
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    Sobre nosotros
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      handleLinkClick(
                        "Políticas de privacidad",
                        "En Casa Fácil protegemos tu información personal de acuerdo con la ley colombiana. Todos tus datos son tratados de manera confidencial y segura.",
                      )
                    }
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    Políticas de privacidad
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      handleLinkClick(
                        "Términos y condiciones",
                        "Al usar Casa Fácil aceptas nuestros términos de servicio. La plataforma es solo para simulación y no constituye una oferta vinculante.",
                      )
                    }
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    Términos y condiciones
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      handleLinkClick(
                        "Preguntas frecuentes",
                        "¿Cómo funciona Casa Fácil? Ingresa tus datos financieros, recibe una evaluación personalizada y descubre propiedades que se ajustan a tu perfil.",
                      )
                    }
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    Preguntas frecuentes
                  </button>
                </li>
              </ul>
            </div>

            {/* Columna 3: Contacto */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:contacto@casafacil.com.co" className="hover:text-white">
                    contacto@casafacil.com.co
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Phone className="h-4 w-4" />
                  <a href="tel:+576012345678" className="hover:text-white">
                    +57 (601) 234-5678
                  </a>
                </div>
                <button
                  onClick={() =>
                    handleLinkClick(
                      "Soporte",
                      "Nuestro equipo de soporte está disponible de lunes a viernes de 8:00 AM a 6:00 PM. Contáctanos por correo o teléfono.",
                    )
                  }
                  className="text-sm text-gray-300 hover:text-white transition-colors block"
                >
                  Centro de soporte
                </button>
              </div>
            </div>

            {/* Columna 4: Redes sociales */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <button
                  onClick={() =>
                    handleLinkClick(
                      "Redes sociales",
                      "Síguenos en nuestras redes sociales para estar al día con noticias, consejos y promociones sobre créditos hipotecarios.",
                    )
                  }
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </button>
                <button
                  onClick={() =>
                    handleLinkClick(
                      "Redes sociales",
                      "Síguenos en nuestras redes sociales para estar al día con noticias, consejos y promociones sobre créditos hipotecarios.",
                    )
                  }
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </button>
                <button
                  onClick={() =>
                    handleLinkClick(
                      "Redes sociales",
                      "Síguenos en nuestras redes sociales para estar al día con noticias, consejos y promociones sobre créditos hipotecarios.",
                    )
                  }
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </button>
                <button
                  onClick={() =>
                    handleLinkClick(
                      "Redes sociales",
                      "Síguenos en nuestras redes sociales para estar al día con noticias, consejos y promociones sobre créditos hipotecarios.",
                    )
                  }
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Aviso legal */}
          <div className="mt-8 pt-8 border-t border-gray-600">
            <p className="text-xs text-gray-400 text-center leading-relaxed">
              © 2025 Casa Fácil S.A.S. Todos los derechos reservados. La información mostrada es una simulación y no
              constituye oferta vinculante de entidades financieras. Los resultados son estimados y pueden variar según
              las condiciones reales del mercado y las políticas de cada entidad.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal de contenido */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{modalContent.title}</DialogTitle>
            <DialogDescription className="pt-4">{modalContent.content}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <Button onClick={() => setShowModal(false)}>Cerrar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
