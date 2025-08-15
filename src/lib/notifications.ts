import toast from 'react-hot-toast';

// Tipos de notificaciones
export type NotificationType = 'success' | 'error' | 'loading' | 'info';

// Función para mostrar notificaciones de éxito
export const showSuccess = (message: string) => {
  toast.success(message, {
    icon: '✅',
  });
};

// Función para mostrar notificaciones de error
export const showError = (message: string) => {
  toast.error(message, {
    icon: '❌',
  });
};

// Función para mostrar notificaciones de carga
export const showLoading = (message: string) => {
  return toast.loading(message, {
    icon: '⏳',
  });
};

// Función para mostrar notificaciones de información
export const showInfo = (message: string) => {
  toast(message, {
    icon: 'ℹ️',
  });
};

// Función para mostrar notificaciones de productos
export const showProductNotification = {
  // Producto agregado al carrito
  addedToCart: (productName: string) => {
    showSuccess(`${productName} agregado al carrito`);
  },

  // Producto removido del carrito
  removedFromCart: (productName: string) => {
    showInfo(`${productName} removido del carrito`);
  },

  // Producto agregado a favoritos
  addedToFavorites: (productName: string) => {
    showSuccess(`❤️ ${productName} agregado a favoritos`);
  },

  // Producto removido de favoritos
  removedFromFavorites: (productName: string) => {
    showInfo(`💔 ${productName} removido de favoritos`);
  },

  // Producto creado exitosamente
  created: (productName: string) => {
    showSuccess(`🎉 Producto "${productName}" creado exitosamente`);
  },

  // Producto actualizado exitosamente
  updated: (productName: string) => {
    showSuccess(`✅ Producto "${productName}" actualizado exitosamente`);
  },

  // Producto eliminado exitosamente
  deleted: (productName: string) => {
    showSuccess(`🗑️ Producto "${productName}" eliminado exitosamente`);
  },

  // Error al crear producto
  createError: (error: string) => {
    showError(`❌ Error al crear producto: ${error}`);
  },

  // Error al actualizar producto
  updateError: (error: string) => {
    showError(`❌ Error al actualizar producto: ${error}`);
  },

  // Error al eliminar producto
  deleteError: (error: string) => {
    showError(`❌ Error al eliminar producto: ${error}`);
  },
};

// Función para mostrar notificaciones de imágenes
export const showImageNotification = {
  // Imagen subida exitosamente
  uploaded: () => {
    showSuccess('📸 Imagen subida exitosamente');
  },

  // Error al subir imagen
  uploadError: (error: string) => {
    showError(`❌ Error al subir imagen: ${error}`);
  },

  // Imagen eliminada exitosamente
  deleted: () => {
    showSuccess('🗑️ Imagen eliminada exitosamente');
  },

  // Error al eliminar imagen
  deleteError: (error: string) => {
    showError(`❌ Error al eliminar imagen: ${error}`);
  },

  // Validación de archivo
  invalidFile: (message: string) => {
    showError(`⚠️ ${message}`);
  },
};

// Función para mostrar notificaciones de autenticación
export const showAuthNotification = {
  // Usuario autenticado exitosamente
  signedIn: (userName: string) => {
    showSuccess(`👋 ¡Bienvenido, ${userName}!`);
  },

  // Usuario desautenticado exitosamente
  signedOut: () => {
    showInfo('👋 ¡Hasta luego!');
  },

  // Error de autenticación
  error: (error: string) => {
    showError(`❌ Error de autenticación: ${error}`);
  },
};

// Función para mostrar notificaciones de carrito
export const showCartNotification = {
  // Carrito vaciado
  emptied: () => {
    showInfo('🛒 Carrito vaciado');
  },

  // Checkout iniciado
  checkoutStarted: () => {
    showLoading('Procesando tu pedido...');
  },

  // Checkout completado
  checkoutCompleted: () => {
    showSuccess('🎉 ¡Pedido realizado exitosamente!');
  },

  // Error en checkout
  checkoutError: (error: string) => {
    showError(`❌ Error en el checkout: ${error}`);
  },
};

// Función para mostrar notificaciones de validación
export const showValidationNotification = {
  // Campos requeridos
  requiredFields: () => {
    showError('⚠️ Por favor completa todos los campos requeridos');
  },

  // Selección requerida
  requiredSelection: (field: string) => {
    showError(`⚠️ Por favor selecciona ${field}`);
  },

  // Formato inválido
  invalidFormat: (field: string) => {
    showError(`⚠️ Formato inválido para ${field}`);
  },
};


