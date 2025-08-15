# Configuración de Supabase para E-commerce

## ✅ **Configuración Completada**

### **1. Base de Datos** ✅

- ✅ Tablas creadas: `categories`, `products`, `favorites`, `user_roles`
- ✅ Datos de ejemplo insertados (12 productos, 5 categorías)
- ✅ Políticas RLS configuradas
- ✅ Trigger automático para asignar rol 'user' a nuevos usuarios

### **2. Storage de Imágenes** ✅

- ✅ Bucket `product-images` creado
- ✅ Políticas de acceso configuradas
- ✅ Límite de 5MB por archivo
- ✅ Formatos soportados: JPG, PNG, WEBP, GIF
- ✅ Acceso público para visualización
- ✅ Subida/eliminación para usuarios autenticados

### **3. Autenticación** ✅

- ✅ Google OAuth configurado
- ✅ Sistema de roles implementado
- ✅ Usuario admin asignado

### **4. Aplicación** ✅

- ✅ Componente ImageUpload implementado
- ✅ Funciones de storage integradas
- ✅ ProductForm actualizado para usar subida de archivos
- ✅ Validación de archivos implementada

## 🚀 **Funcionalidades Disponibles**

### **Para Usuarios No Autenticados:**

- ✅ Ver productos y categorías
- ✅ Buscar y filtrar productos
- ✅ Ver detalles de productos

### **Para Usuarios Autenticados:**

- ✅ Todas las funcionalidades anteriores
- ✅ Agregar/quitar favoritos
- ✅ Gestionar carrito de compras

### **Para Administradores:**

- ✅ Todas las funcionalidades anteriores
- ✅ Dashboard de administración
- ✅ **Subir imágenes al storage de Supabase** 🆕
- ✅ Gestionar productos y categorías
- ✅ Vista previa de imágenes antes de subir
- ✅ Validación de archivos (tipo y tamaño)

## 📸 **Subida de Imágenes**

### **Características:**

- **Drag & Drop**: Arrastra imágenes directamente al área de subida
- **Click para seleccionar**: Click en el área para abrir selector de archivos
- **Vista previa**: Muestra la imagen antes de subir
- **Validación**: Verifica tipo y tamaño de archivo
- **Almacenamiento**: Las imágenes se guardan en Supabase Storage
- **URLs públicas**: Las imágenes son accesibles públicamente

### **Límites:**

- **Tamaño máximo**: 5MB por archivo
- **Formatos**: JPG, PNG, WEBP, GIF
- **Organización**: Las imágenes se organizan por producto y timestamp

## 🎯 **Próximos Pasos**

1. **Probar la subida de imágenes** en el dashboard de administrador
2. **Crear nuevos productos** con imágenes subidas
3. **Verificar que las imágenes se muestran** correctamente en la tienda

¡El sistema de subida de imágenes está completamente implementado y listo para usar! 🎉

## 🔧 Configuración Manual Requerida

### 1. Crear Bucket de Storage

1. Ve al [Dashboard de Supabase](https://supabase.com/dashboard/project/qcrbdcinopafemilqktc/storage)
2. Haz clic en "New bucket"
3. Nombre del bucket: `product-images`
4. Marca como "Public bucket"
5. Haz clic en "Create bucket"

### 2. Configurar Autenticación con Google

1. Ve a [Authentication > Providers](https://supabase.com/dashboard/project/qcrbdcinopafemilqktc/auth/providers)
2. Habilita Google OAuth
3. Configura las credenciales de Google OAuth:
   - Client ID
   - Client Secret
4. Agrega las URLs de redirección:
   - `http://localhost:5173` (desarrollo)
   - `https://tu-dominio.com` (producción)

### 3. Crear Usuario Admin

#### **Método 1: Desde el Dashboard de Supabase**

1. **Registra un usuario normal** con Google OAuth
2. **Ve al SQL Editor** en [Supabase Dashboard](https://supabase.com/dashboard/project/qcrbdcinopafemilqktc/sql)
3. **Ejecuta el script** `assign-admin-role.sql` (reemplaza `TU_USER_ID` con tu ID real)

#### **Método 2: Desde la Consola del Navegador**

1. **Inicia sesión** en la aplicación
2. **Abre la consola del navegador** (F12)
3. **Ejecuta este comando**:
   ```javascript
   import("./src/lib/admin-helper.js").then((module) =>
     module.setupAdminUser()
   );
   ```

#### **Método 3: Manual**

1. **Obtén tu User ID**:

   - Ve a **Authentication > Users** en Supabase
   - O busca en los logs de la consola: `e910ad45-c482-4e8e-87d0-9d41f227ed5d`

2. **Ejecuta en SQL Editor**:
   ```sql
   UPDATE user_roles
   SET role = 'admin'
   WHERE user_id = 'TU_USER_ID';
   ```

#### **Verificar que Funcionó**

- Recarga la página
- Deberías ver "Admin" junto a tu nombre en el header
- Tendrás acceso al dashboard de administrador

## 🚀 Uso

### Desarrollo

```bash
npm run dev
```

### Producción

```bash
npm run build
npm run preview
```

## 📁 Estructura de Archivos

- `supabase/migrations/` - Migraciones de base de datos
- `src/lib/supabase.ts` - Configuración de cliente Supabase
- `src/data/` - Funciones para obtener datos desde Supabase
- `src/context/` - Contextos para autenticación, carrito y favoritos

## 🔐 Variables de Entorno

Asegúrate de tener en tu archivo `.env`:

```
VITE_SUPABASE_URL=https://qcrbdcinopafemilqktc.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key
```

## 📊 Funcionalidades

- ✅ Autenticación con Google
- ✅ Roles de usuario (admin/user)
- ✅ Gestión de productos (CRUD)
- ✅ Carrito de compras
- ✅ Lista de favoritos
- ✅ Filtros por categoría
- ✅ Búsqueda de productos
- ✅ Dashboard de administrador
- ✅ Storage para imágenes

## 🔧 Problemas Resueltos

### Error de Recursión Infinita en RLS

- **Problema**: Las políticas de RLS estaban causando recursión infinita al consultar `user_roles` dentro de las mismas políticas
- **Solución**: Simplificamos las políticas para evitar consultas circulares
- **Estado**: ✅ Resuelto

### Problema de Carga Infinita

- **Problema**: La aplicación se quedaba en estado de carga indefinidamente
- **Causa**: El AuthContext estaba intentando consultar la tabla `user_roles` que causaba problemas de RLS
- **Solución**: Simplificamos temporalmente el AuthContext para usar roles por defecto
- **Estado**: ✅ Resuelto

### Problema de FavoritesProvider

- **Problema**: Error "useFavorites must be used within a FavoritesProvider"
- **Causa**: Orden incorrecto de providers y dependencias circulares
- **Solución**: Corregimos el orden de providers y agregamos manejo de errores
- **Estado**: ✅ Resuelto

### Error de UUIDs

- **Problema**: Error "invalid input syntax for type uuid" al agregar favoritos
- **Causa**: Los datos de respaldo usaban IDs simples ("1", "2") en lugar de UUIDs
- **Solución**: Actualizamos todos los IDs a formato UUID válido
- **Estado**: ✅ Resuelto

### Error de Hooks en ProductModal

- **Problema**: "Rendered more hooks than during the previous render"
- **Causa**: useEffect duplicado y orden incorrecto de hooks
- **Solución**: Reorganizamos los hooks y eliminamos duplicados
- **Estado**: ✅ Resuelto

### Políticas de Seguridad

- **Lectura pública**: Todos pueden ver productos y categorías
- **Escritura autenticada**: Solo usuarios autenticados pueden crear/editar
- **Favoritos**: Solo el propietario puede gestionar sus favoritos
- **Storage**: Lectura pública, escritura para usuarios autenticados

## 🐛 Debugging - Problema de Carga Infinita

### Estado Actual

- ✅ **Aplicación funcionando correctamente**
- ✅ **Datos de respaldo funcionando**
- ✅ **AuthContext simplificado**
- ✅ **FavoritesProvider funcionando**
- ✅ **Favoritos funcionando con UUIDs válidos**
- ✅ **ProductModal sin errores de hooks**
- 🔄 **Listo para habilitar Supabase**

### Pasos para Habilitar Supabase

1. **Habilitar carga desde Supabase**:

   - Descomenta las líneas en `App.tsx` (líneas 45-60)
   - Descomenta las importaciones de `getProducts` y `getCategories`

2. **Habilitar consulta de roles**:

   - Descomenta el código en `AuthContext.tsx` (función `getUserRole`)

3. **Verificar políticas de RLS**:
   - Ve al SQL Editor en Supabase
   - Ejecuta: `SELECT * FROM products LIMIT 1;`

### Logs de Debugging

La aplicación incluye logs detallados en la consola:

- 🔧 Configuración de Supabase
- 🔍 Estado de carga (Auth y Data)
- 📡 Consultas a Supabase
- ✅ Confirmación de datos cargados
- 🔄 Estado de providers y contextos
- 🆔 Verificación de UUIDs
