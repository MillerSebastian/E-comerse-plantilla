import React, { useState, useEffect } from "react";
import { X, Download, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Verificar si ya está instalado
    const checkIfInstalled = () => {
      if (window.matchMedia("(display-mode: standalone)").matches) {
        setIsInstalled(true);
        return true;
      }
      return false;
    };

    // Verificar si ya se instaló anteriormente
    const wasInstalled = localStorage.getItem("pwa-installed");
    if (wasInstalled === "true") {
      setIsInstalled(true);
      return;
    }

    // Si ya está instalado, no mostrar el prompt
    if (checkIfInstalled()) {
      return;
    }

    // Escuchar el evento beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Mostrar el prompt después de un delay
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    };

    // Escuchar si se instaló la app
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowPrompt(false);
      localStorage.setItem("pwa-installed", "true");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    try {
      // Mostrar el prompt nativo de instalación
      await deferredPrompt.prompt();

      // Esperar la respuesta del usuario
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === "accepted") {
        console.log("Usuario aceptó la instalación");
        setIsInstalled(true);
        setShowPrompt(false);
        localStorage.setItem("pwa-installed", "true");
      } else {
        console.log("Usuario rechazó la instalación");
        // Ocultar por 7 días si el usuario rechaza
        localStorage.setItem("pwa-dismissed", Date.now().toString());
      }
    } catch (error) {
      console.error("Error al instalar PWA:", error);
    }

    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Ocultar por 24 horas
    localStorage.setItem("pwa-dismissed", Date.now().toString());
  };

  // Verificar si se debe mostrar (no mostrar si se descartó recientemente)
  useEffect(() => {
    const dismissedTime = localStorage.getItem("pwa-dismissed");
    if (dismissedTime) {
      const timeDiff = Date.now() - parseInt(dismissedTime);
      const oneDay = 24 * 60 * 60 * 1000; // 24 horas

      if (timeDiff < oneDay) {
        setShowPrompt(false);
      }
    }
  }, []);

  // No mostrar si ya está instalado o no hay prompt disponible
  if (isInstalled || !showPrompt || !deferredPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 animate-slide-up">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 max-w-sm mx-auto">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-amber-600" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-gray-900">
              Instalar Fashion Store
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Instala nuestra app para una experiencia más rápida y acceso
              offline
            </p>

            <div className="flex space-x-2 mt-3">
              <button
                onClick={handleInstallClick}
                className="flex-1 bg-amber-600 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center justify-center space-x-1"
              >
                <Download className="w-3 h-3" />
                <span>Instalar</span>
              </button>

              <button
                onClick={handleDismiss}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
