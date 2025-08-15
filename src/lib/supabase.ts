import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log("🔧 Supabase Config:", {
  url: supabaseUrl ? "✅ Configurado" : "❌ No configurado",
  key: supabaseAnonKey ? "✅ Configurado" : "❌ No configurado"
});

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Storage helpers
export const uploadProductImage = async (file: File, productId: string) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${productId}-${Date.now()}.${fileExt}`
  const filePath = `products/${fileName}`

  const { data, error } = await supabase.storage
    .from('product-images')
    .upload(filePath, file)

  if (error) {
    throw error
  }

  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(filePath)

  return publicUrl
}

export const deleteProductImage = async (imageUrl: string) => {
  const path = imageUrl.split('/').pop()
  if (path) {
    await supabase.storage
      .from('product-images')
      .remove([`products/${path}`])
  }
}