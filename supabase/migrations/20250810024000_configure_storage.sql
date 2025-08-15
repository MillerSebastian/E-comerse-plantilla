-- Configuración completa del storage para imágenes de productos

-- 1. Crear el bucket si no existe
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- 2. Políticas para acceso público a las imágenes
DROP POLICY IF EXISTS "Product images are publicly accessible" ON storage.objects;
CREATE POLICY "Product images are publicly accessible" ON storage.objects 
FOR SELECT USING (bucket_id = 'product-images');

-- 3. Políticas para que usuarios autenticados puedan subir imágenes
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
CREATE POLICY "Authenticated users can upload images" ON storage.objects 
FOR INSERT WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

-- 4. Políticas para que usuarios autenticados puedan actualizar imágenes
DROP POLICY IF EXISTS "Authenticated users can update images" ON storage.objects;
CREATE POLICY "Authenticated users can update images" ON storage.objects 
FOR UPDATE USING (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

-- 5. Políticas para que usuarios autenticados puedan eliminar imágenes
DROP POLICY IF EXISTS "Authenticated users can delete images" ON storage.objects;
CREATE POLICY "Authenticated users can delete images" ON storage.objects 
FOR DELETE USING (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

-- 6. Función helper para generar nombres únicos de archivo
CREATE OR REPLACE FUNCTION generate_image_filename(product_id UUID, original_filename TEXT)
RETURNS TEXT AS $$
DECLARE
  file_extension TEXT;
  timestamp_str TEXT;
BEGIN
  -- Extraer la extensión del archivo original
  file_extension := CASE 
    WHEN original_filename LIKE '%.jpg' OR original_filename LIKE '%.jpeg' THEN '.jpg'
    WHEN original_filename LIKE '%.png' THEN '.png'
    WHEN original_filename LIKE '%.webp' THEN '.webp'
    WHEN original_filename LIKE '%.gif' THEN '.gif'
    ELSE '.jpg'
  END;
  
  -- Generar timestamp
  timestamp_str := to_char(now(), 'YYYYMMDD_HH24MISS');
  
  -- Retornar nombre único
  RETURN 'products/' || product_id::text || '/' || timestamp_str || file_extension;
END;
$$ LANGUAGE plpgsql;


