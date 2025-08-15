import { supabase } from './supabase';
import { Product } from '../types';

// Función para crear un nuevo producto
export const createProduct = async (productData: Omit<Product, 'id' | 'createdAt'>): Promise<{ success: boolean; product?: Product; error?: string }> => {
  try {
    console.log("📝 createProduct: Iniciando creación...", productData);

    const { data, error } = await supabase
      .from('products')
      .insert({
        name: productData.name,
        price: productData.price,
        category_id: productData.category.id,
        description: productData.description,
        image: productData.image,
        sizes: productData.sizes,
        colors: productData.colors,
        stock: productData.stock,
        featured: productData.featured
      })
      .select(`
        *,
        categories (
          id,
          name,
          slug,
          icon
        )
      `)
      .single();

    if (error) {
      console.error("❌ createProduct: Error de Supabase:", error);
      return {
        success: false,
        error: `Error al crear producto: ${error.message}`
      };
    }

    // Transformar los datos para que coincidan con la interfaz Product
    const product: Product = {
      id: data.id,
      name: data.name,
      price: data.price,
      category: {
        id: data.categories.id,
        name: data.categories.name,
        slug: data.categories.slug,
        icon: data.categories.icon
      },
      description: data.description,
      image: data.image,
      sizes: data.sizes,
      colors: data.colors,
      stock: data.stock,
      featured: data.featured,
      createdAt: data.created_at
    };

    console.log("✅ createProduct: Producto creado exitosamente", product);
    return { success: true, product };

  } catch (error) {
    console.error("❌ createProduct: Error general:", error);
    return {
      success: false,
      error: `Error inesperado: ${error instanceof Error ? error.message : 'Error desconocido'}`
    };
  }
};

// Función para actualizar un producto existente
export const updateProduct = async (productId: string, productData: Omit<Product, 'id' | 'createdAt'>): Promise<{ success: boolean; product?: Product; error?: string }> => {
  try {
    console.log("📝 updateProduct: Iniciando actualización...", { productId, productData });

    const { data, error } = await supabase
      .from('products')
      .update({
        name: productData.name,
        price: productData.price,
        category_id: productData.category.id,
        description: productData.description,
        image: productData.image,
        sizes: productData.sizes,
        colors: productData.colors,
        stock: productData.stock,
        featured: productData.featured
      })
      .eq('id', productId)
      .select(`
        *,
        categories (
          id,
          name,
          slug,
          icon
        )
      `)
      .single();

    if (error) {
      console.error("❌ updateProduct: Error de Supabase:", error);
      return {
        success: false,
        error: `Error al actualizar producto: ${error.message}`
      };
    }

    // Transformar los datos para que coincidan con la interfaz Product
    const product: Product = {
      id: data.id,
      name: data.name,
      price: data.price,
      category: {
        id: data.categories.id,
        name: data.categories.name,
        slug: data.categories.slug,
        icon: data.categories.icon
      },
      description: data.description,
      image: data.image,
      sizes: data.sizes,
      colors: data.colors,
      stock: data.stock,
      featured: data.featured,
      createdAt: data.created_at
    };

    console.log("✅ updateProduct: Producto actualizado exitosamente", product);
    return { success: true, product };

  } catch (error) {
    console.error("❌ updateProduct: Error general:", error);
    return {
      success: false,
      error: `Error inesperado: ${error instanceof Error ? error.message : 'Error desconocido'}`
    };
  }
};

// Función para eliminar un producto
export const deleteProduct = async (productId: string): Promise<{ success: boolean; error?: string }> => {
  try {
    console.log("🗑️ deleteProduct: Eliminando producto...", productId);

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);

    if (error) {
      console.error("❌ deleteProduct: Error de Supabase:", error);
      return {
        success: false,
        error: `Error al eliminar producto: ${error.message}`
      };
    }

    console.log("✅ deleteProduct: Producto eliminado exitosamente");
    return { success: true };

  } catch (error) {
    console.error("❌ deleteProduct: Error general:", error);
    return {
      success: false,
      error: `Error inesperado: ${error instanceof Error ? error.message : 'Error desconocido'}`
    };
  }
};


