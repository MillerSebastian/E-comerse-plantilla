const CACHE_NAME = "fashion-store-v1.0.0";
const urlsToCache = [
  "/",
  "/index.html",
  "/manifest.json",
  "/favicon.svg",
  "/icon-192x192.png",
  "/icon-512x512.png",
];

// Instalación del Service Worker
self.addEventListener("install", (event) => {
  console.log("Service Worker: Instalando...");
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Service Worker: Cache abierto");
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log("Service Worker: Instalación completada");
        return self.skipWaiting();
      })
  );
});

// Activación del Service Worker
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Activando...");
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log(
                "Service Worker: Eliminando cache antiguo:",
                cacheName
              );
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log("Service Worker: Activación completada");
        return self.clients.claim();
      })
  );
});

// Interceptación de fetch requests
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Estrategia: Network First para API calls, Cache First para recursos estáticos
  if (request.method === "GET") {
    // Para recursos estáticos (CSS, JS, imágenes)
    if (
      request.destination === "style" ||
      request.destination === "script" ||
      request.destination === "image" ||
      url.pathname.startsWith("/static/")
    ) {
      event.respondWith(
        caches.match(request).then((response) => {
          if (response) {
            return response; // Retorna desde cache si existe
          }
          return fetch(request).then((response) => {
            // No cachear respuestas no válidas
            if (
              !response ||
              response.status !== 200 ||
              response.type !== "basic"
            ) {
              return response;
            }

            // Clonar la respuesta para cachearla
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });

            return response;
          });
        })
      );
    }

    // Para API calls y navegación
    else {
      event.respondWith(
        fetch(request)
          .then((response) => {
            // Si la red funciona, actualizar cache
            if (response && response.status === 200) {
              const responseToCache = response.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseToCache);
              });
            }
            return response;
          })
          .catch(() => {
            // Si falla la red, intentar desde cache
            return caches.match(request).then((response) => {
              if (response) {
                return response;
              }
              // Si no hay cache, mostrar página offline
              if (request.destination === "document") {
                return caches.match("/offline.html");
              }
              return new Response("Offline", { status: 503 });
            });
          })
      );
    }
  }
});

// Manejo de mensajes del cliente
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// Manejo de push notifications (futuro)
self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: "/icon-192x192.png",
      badge: "/icon-72x72.png",
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1,
      },
      actions: [
        {
          action: "explore",
          title: "Ver Productos",
          icon: "/icon-96x96.png",
        },
        {
          action: "close",
          title: "Cerrar",
          icon: "/icon-96x96.png",
        },
      ],
    };

    event.waitUntil(self.registration.showNotification(data.title, options));
  }
});

// Manejo de clicks en notifications
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/"));
  }
});
