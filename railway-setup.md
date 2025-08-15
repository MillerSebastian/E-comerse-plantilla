# 🚀 Guía de Despliegue en Railway

## ✅ Estado Actual

Tu aplicación está **lista para desplegar** en Railway con todas las optimizaciones PWA implementadas.

## 📋 Pasos para Desplegar en Railway

### 1. **Preparar el Repositorio**

```bash
# Asegúrate de que todos los cambios estén commitados
git add .
git commit -m "Ready for Railway deployment"
git push origin main
```

### 2. **Conectar con Railway**

1. Ve a [Railway.app](https://railway.app)
2. Inicia sesión con tu cuenta de GitHub
3. Haz clic en "New Project"
4. Selecciona "Deploy from GitHub repo"
5. Selecciona tu repositorio

### 3. **Configurar Variables de Entorno**

En Railway Dashboard, ve a la pestaña "Variables" y agrega:

```env
VITE_SUPABASE_URL=https://qcrbdcinopafemilqktc.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
NODE_ENV=production
```

### 4. **Configurar Dominio Personalizado (Opcional)**

1. Ve a la pestaña "Settings"
2. En "Domains", agrega tu dominio personalizado
3. Configura los registros DNS según las instrucciones

## 🔧 Configuraciones Automáticas

### **Build Process**

- ✅ **Comando de build**: `npm run build`
- ✅ **Comando de start**: `npm start`
- ✅ **Puerto**: Automático (variable `$PORT`)
- ✅ **Health check**: `/` (página principal)

### **Optimizaciones Implementadas**

- ✅ **Node.js**: >=18.0.0
- ✅ **NPM**: >=8.0.0
- ✅ **Build optimizado** para producción
- ✅ **PWA configurada** con Service Worker
- ✅ **Cache inteligente** de recursos

## 🌐 URLs Importantes

### **Después del Despliegue**

- **URL de Railway**: `https://tu-app.railway.app`
- **URL personalizada**: `https://tu-dominio.com` (si configuras dominio)

### **Actualizar Meta Tags**

Una vez desplegado, actualiza las URLs en `index.html`:

```html
<!-- Cambiar estas URLs -->
<meta property="og:url" content="https://tu-app.railway.app/" />
<meta property="twitter:url" content="https://tu-app.railway.app/" />
```

## 📱 Funcionalidades PWA en Producción

### **Instalación**

- ✅ **Android**: Chrome → Menú → "Instalar aplicación"
- ✅ **iOS**: Safari → Compartir → "Añadir a pantalla de inicio"
- ✅ **Desktop**: Icono de instalación en barra de direcciones

### **Funcionalidades Offline**

- ✅ **Cache automático** de recursos
- ✅ **Página offline** personalizada
- ✅ **Sincronización** cuando vuelve la conexión

## 🔍 Verificación Post-Despliegue

### **Checklist de Verificación**

- [ ] La aplicación carga correctamente
- [ ] Los productos se muestran
- [ ] La autenticación funciona
- [ ] El prompt de instalación PWA aparece
- [ ] La funcionalidad offline funciona
- [ ] Los iconos se muestran correctamente

### **Herramientas de Testing**

1. **Lighthouse**: Para verificar PWA score
2. **Chrome DevTools**: Application → Manifest
3. **Network tab**: Para verificar cache
4. **Mobile testing**: Usar modo responsive

## 🚨 Solución de Problemas Comunes

### **Error de Build**

```bash
# Verificar logs en Railway Dashboard
# Asegúrate de que todas las dependencias estén en package.json
```

### **Error de Variables de Entorno**

```bash
# Verificar que VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY estén configuradas
# Reiniciar el servicio después de cambiar variables
```

### **PWA No Funciona**

```bash
# Verificar que el manifest.json esté en /public
# Comprobar que el Service Worker se registre correctamente
# Verificar HTTPS (requerido para PWA)
```

## 📊 Monitoreo

### **Métricas a Revisar**

- **Uptime**: Disponibilidad del servicio
- **Response time**: Tiempo de respuesta
- **Build time**: Tiempo de construcción
- **Deploy time**: Tiempo de despliegue

### **Logs**

- Revisar logs en Railway Dashboard
- Configurar alertas para errores
- Monitorear uso de recursos

## 🔄 Actualizaciones Automáticas

### **Configurar Auto-Deploy**

1. En Railway Dashboard, ve a "Settings"
2. Habilita "Auto Deploy"
3. Selecciona la rama (main/master)

### **Rollback**

- Railway mantiene versiones anteriores
- Puedes hacer rollback desde el dashboard
- Útil si una actualización causa problemas

## 💰 Optimización de Costos

### **Configuraciones Recomendadas**

- **Plan**: Free tier para desarrollo
- **Instancias**: 1 para desarrollo, 2+ para producción
- **Región**: Más cercana a tus usuarios

### **Monitoreo de Uso**

- Revisar uso de recursos mensualmente
- Optimizar build size si es necesario
- Considerar CDN para assets estáticos

---

## 🎉 ¡Listo para Desplegar!

Tu aplicación está completamente preparada para Railway con:

- ✅ PWA funcional
- ✅ Optimizaciones móviles
- ✅ SEO mejorado
- ✅ Configuración de producción
- ✅ Variables de entorno configuradas

**¡Solo necesitas conectar tu repositorio y configurar las variables de entorno!**
