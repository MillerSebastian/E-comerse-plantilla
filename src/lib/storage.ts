import { supabase } from './supabase';

// Tipos para el storage
export interface UploadResult {
  success: boolean;
  url?: string;
  path?: string;
  error?: string;
}

export interface DeleteResult {
  success: boolean;
  error?: string;
}

// Función para subir imagen de producto
export const uploadProductImage = async (
  file: File,
  productId: string
): Promise<UploadResult> => {
  try {
    console.log("📤 uploadProductImage: Iniciando subida...", {
      fileName: file.name,
      fileSize: file.size,
      productId
    });

    // Validar tipo de archivo
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return {
        success: false,
        error: 'Tipo de archivo no permitido. Solo se permiten: JPG, PNG, WEBP, GIF'
      };
    }

    // Validar tamaño (5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return {
        success: false,
        error: 'El archivo es demasiado grande. Máximo 5MB'
      };
    }

    // Generar nombre único para el archivo
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileExtension = file.name.split('.').pop();
    const fileName = `products/${productId}/${timestamp}.${fileExtension}`;

    console.log("📤 uploadProductImage: Nombre generado:", fileName);

    // Subir archivo a Supabase Storage
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error("❌ uploadProductImage: Error de Supabase:", error);
      return {
        success: false,
        error: `Error al subir imagen: ${error.message}`
      };
    }

    // Obtener URL pública
    const { data: urlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    console.log("✅ uploadProductImage: Imagen subida exitosamente", {
      path: data.path,
      url: urlData.publicUrl
    });

    return {
      success: true,
      url: urlData.publicUrl,
      path: data.path
    };

  } catch (error) {
    console.error("❌ uploadProductImage: Error general:", error);
    return {
      success: false,
      error: `Error inesperado: ${error instanceof Error ? error.message : 'Error desconocido'}`
    };
  }
};

// Función para eliminar imagen
export const deleteProductImage = async (imagePath: string): Promise<DeleteResult> => {
  try {
    console.log("🗑️ deleteProductImage: Eliminando imagen...", imagePath);

    const { error } = await supabase.storage
      .from('product-images')
      .remove([imagePath]);

    if (error) {
      console.error("❌ deleteProductImage: Error de Supabase:", error);
      return {
        success: false,
        error: `Error al eliminar imagen: ${error.message}`
      };
    }

    console.log("✅ deleteProductImage: Imagen eliminada exitosamente");
    return { success: true };

  } catch (error) {
    console.error("❌ deleteProductImage: Error general:", error);
    return {
      success: false,
      error: `Error inesperado: ${error instanceof Error ? error.message : 'Error desconocido'}`
    };
  }
};

// Función para obtener URL pública de una imagen
export const getImageUrl = (imagePath: string): string => {
  const { data } = supabase.storage
    .from('product-images')
    .getPublicUrl(imagePath);
  
  return data.publicUrl;
};

// Función para validar archivo antes de subir
export const validateImageFile = (file: File): { valid: boolean; error?: string } => {
  // Validar tipo
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Tipo de archivo no permitido. Solo se permiten: JPG, PNG, WEBP, GIF'
    };
  }

  // Validar tamaño (5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'El archivo es demasiado grande. Máximo 5MB'
    };
  }

  return { valid: true };
};


