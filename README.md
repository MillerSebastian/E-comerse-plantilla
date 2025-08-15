# Fashion Store - PWA E-commerce

Una aplicación de e-commerce moderna construida como Progressive Web App (PWA) con React, TypeScript y Supabase.

## 🚀 Características Principales

### 📱 **Progressive Web App (PWA)**

- ✅ **Instalable** en dispositivos móviles y de escritorio
- ✅ **Funcionalidad offline** con Service Worker
- ✅ **Cache inteligente** de recursos estáticos
- ✅ **Actualizaciones automáticas** en segundo plano
- ✅ **Pantalla de carga** personalizada
- ✅ **Notificaciones push** (preparado para futuro)

### 🎨 **Experiencia Móvil Optimizada**

- ✅ **Diseño responsive** con Tailwind CSS
- ✅ **Gestos táctiles** mejorados
- ✅ **Áreas de toque** optimizadas (44px mínimo)
- ✅ **Scrolling suave** en iOS
- ✅ **Prevención de zoom** en inputs
- ✅ **Soporte para notch** en dispositivos iOS
- ✅ **Detección de orientación** automática

### 🔍 **SEO y Meta Tags**

- ✅ **Meta tags completos** para redes sociales
- ✅ **Open Graph** para Facebook
- ✅ **Twitter Cards** para Twitter
- ✅ **Structured Data** (Schema.org)
- ✅ **Favicon completo** en múltiples tamaños
- ✅ **Datos estructurados** para motores de búsqueda

### 🛒 **Funcionalidades de E-commerce**

- ✅ **Catálogo de productos** con filtros
- ✅ **Carrito de compras** persistente
- ✅ **Lista de favoritos** sincronizada
- ✅ **Búsqueda en tiempo real**
- ✅ **Vista detallada** de productos
- ✅ **Productos relacionados**

### 👥 **Sistema de Usuarios**

- ✅ **Autenticación** con Google OAuth
- ✅ **Roles de usuario** (admin/user)
- ✅ **Panel de administración** completo
- ✅ **Gestión de productos** (CRUD)
- ✅ **Subida de imágenes** al storage

## 📱 Instalación como PWA

### En Android (Chrome):

1. Abre la aplicación en Chrome
2. Toca el menú (⋮) → "Instalar aplicación"
3. Confirma la instalación
4. La app aparecerá en tu pantalla de inicio

### En iOS (Safari):

1. Abre la aplicación en Safari
2. Toca el botón compartir (📤)
3. Selecciona "Añadir a pantalla de inicio"
4. Confirma la instalación

### En Desktop (Chrome/Edge):

1. Abre la aplicación en el navegador
2. Busca el icono de instalación en la barra de direcciones
3. Haz clic en "Instalar"
4. La app se abrirá en una ventana independiente

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + CSS Variables
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **PWA**: Vite PWA Plugin + Workbox
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Fonts**: Inter (Google Fonts)

## 📦 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd fashion-store-pwa
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=tu_url_supabase
VITE_SUPABASE_ANON_KEY=tu_anon_key
```

### 4. Generar iconos (opcional)

```bash
npm run generate-icons
```

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

### 6. Construir para producción

```bash
npm run build
npm run preview
```

## 🎯 Funcionalidades PWA

### **Instalación Automática**

- Prompt de instalación inteligente
- No molesta si el usuario rechaza
- Recuerda preferencias del usuario

### **Funcionalidad Offline**

- Cache de recursos estáticos
- Página offline personalizada
- Sincronización cuando vuelve la conexión

### **Performance**

- Lazy loading de componentes
- Code splitting automático
- Cache de imágenes y fuentes
- Optimización de bundles

### **Experiencia Nativa**

- Pantalla de splash personalizada
- Iconos adaptativos
- Colores de tema consistentes
- Comportamiento nativo en móviles

## 📱 Optimizaciones Móviles

### **Touch Optimizations**

- Áreas de toque mínimas de 44px
- Feedback táctil mejorado
- Prevención de zoom accidental
- Scrolling suave y natural

### **Performance**

- Optimización de scroll con `requestAnimationFrame`
- Detección de dispositivo automática
- Ajustes específicos para iOS/Android
- Lazy loading de imágenes

### **UX/UI**

- Diseño adaptativo para todas las pantallas
- Soporte para orientación landscape/portrait
- Ajustes para notch y safe areas
- Tipografía optimizada para móviles

## 🔧 Configuración Avanzada

### **Personalizar Colores**

Edita las variables CSS en `src/index.css`:

```css
:root {
  --primary-color: #f59e0b;
  --primary-dark: #d97706;
  --secondary-color: #f97316;
  /* ... más variables */
}
```

### **Configurar PWA**

Modifica `vite.config.ts` para personalizar:

- Nombre de la aplicación
- Colores del tema
- Iconos y shortcuts
- Estrategias de cache

### **Optimizar Performance**

- Ajusta las estrategias de cache en el Service Worker
- Configura lazy loading de rutas
- Optimiza imágenes con formatos modernos (WebP)

## 📊 Métricas de Performance

### **Lighthouse Scores Objetivo**

- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 95+
- **PWA**: 100

### **Core Web Vitals**

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

## 🚀 Despliegue

### **Vercel (Recomendado)**

```bash
npm install -g vercel
vercel
```

### **Netlify**

```bash
npm run build
# Subir carpeta dist a Netlify
```

### **Firebase Hosting**

```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

## 📈 Próximas Mejoras

- [ ] **Notificaciones push** en tiempo real
- [ ] **Sincronización offline** de datos
- [ ] **Modo oscuro** automático
- [ ] **Analytics** integrado
- [ ] **A/B Testing** para optimización
- [ ] **Pago offline** con sincronización
- [ ] **Gamificación** y recompensas
- [ ] **Chat en vivo** integrado

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la [documentación de Supabase](https://supabase.com/docs)
2. Consulta la [guía de PWAs](https://web.dev/progressive-web-apps/)
3. Abre un issue en este repositorio

---

**¡Disfruta tu nueva PWA de e-commerce! 🎉**
