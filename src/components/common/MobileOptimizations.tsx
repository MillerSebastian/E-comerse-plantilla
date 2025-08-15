import React, { useEffect } from "react";

const MobileOptimizations: React.FC = () => {
  useEffect(() => {
    // Prevenir zoom en inputs en iOS
    const preventZoom = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    };

    // Mejorar scrolling en iOS
    const improveScrolling = () => {
      document.body.style.webkitOverflowScrolling = "touch";
    };

    // Detectar orientación del dispositivo
    const handleOrientationChange = () => {
      const isLandscape = window.innerWidth > window.innerHeight;
      document.body.classList.toggle("landscape", isLandscape);
    };

    // Detectar si es PWA instalada
    const detectPWA = () => {
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;
      const isInApp = window.navigator.standalone === true;

      if (isStandalone || isInApp) {
        document.body.classList.add("pwa-installed");
        // Ajustar para notch en iOS
        document.documentElement.style.setProperty(
          "--safe-area-inset-top",
          "env(safe-area-inset-top)"
        );
        document.documentElement.style.setProperty(
          "--safe-area-inset-bottom",
          "env(safe-area-inset-bottom)"
        );
      }
    };

    // Detectar tipo de dispositivo
    const detectDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent);
      const isIOS = /iphone|ipad|ipod/i.test(userAgent);
      const isAndroid = /android/i.test(userAgent);

      document.body.classList.toggle("mobile", isMobile);
      document.body.classList.toggle("ios", isIOS);
      document.body.classList.toggle("android", isAndroid);
    };

    // Mejorar rendimiento en scroll
    const optimizeScroll = () => {
      let ticking = false;

      const updateScroll = () => {
        // Aquí puedes agregar lógica para optimizar el scroll
        ticking = false;
      };

      const requestTick = () => {
        if (!ticking) {
          requestAnimationFrame(updateScroll);
          ticking = true;
        }
      };

      window.addEventListener("scroll", requestTick, { passive: true });

      return () => {
        window.removeEventListener("scroll", requestTick);
      };
    };

    // Detectar conexión
    const detectConnection = () => {
      const updateOnlineStatus = () => {
        const isOnline = navigator.onLine;
        document.body.classList.toggle("online", isOnline);
        document.body.classList.toggle("offline", !isOnline);

        if (!isOnline) {
          // Mostrar notificación de offline
          console.log("Conexión perdida");
        } else {
          console.log("Conexión restaurada");
        }
      };

      window.addEventListener("online", updateOnlineStatus);
      window.addEventListener("offline", updateOnlineStatus);
      updateOnlineStatus();

      return () => {
        window.removeEventListener("online", updateOnlineStatus);
        window.removeEventListener("offline", updateOnlineStatus);
      };
    };

    // Aplicar optimizaciones
    document.addEventListener("touchstart", preventZoom, { passive: false });
    improveScrolling();
    handleOrientationChange();
    detectPWA();
    detectDevice();

    const cleanupScroll = optimizeScroll();
    const cleanupConnection = detectConnection();

    window.addEventListener("orientationchange", handleOrientationChange);
    window.addEventListener("resize", handleOrientationChange);

    // Cleanup
    return () => {
      document.removeEventListener("touchstart", preventZoom);
      window.removeEventListener("orientationchange", handleOrientationChange);
      window.removeEventListener("resize", handleOrientationChange);
      cleanupScroll();
      cleanupConnection();
    };
  }, []);

  // Este componente no renderiza nada visible
  return null;
};

export default MobileOptimizations;
