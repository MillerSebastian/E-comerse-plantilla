-- Solucionar definitivamente el problema de recursión infinita en RLS
-- Eliminar todas las políticas problemáticas y crear unas más simples

-- 1. Eliminar todas las políticas problemáticas
DROP POLICY IF EXISTS "Admins can manage everything" ON products;
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;
DROP POLICY IF EXISTS "Admins can view all roles" ON user_roles;
DROP POLICY IF EXISTS "Authenticated users can manage products" ON products;
DROP POLICY IF EXISTS "Authenticated users can manage categories" ON categories;
DROP POLICY IF EXISTS "Authenticated users can insert roles" ON user_roles;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can manage images" ON storage.objects;

-- 2. Crear políticas simples que no causen recursión
-- Para productos: permitir todo a usuarios autenticados
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
CREATE POLICY "Products are viewable by everyone" ON products 
FOR SELECT USING (true);

DROP POLICY IF EXISTS "Authenticated users can manage products" ON products;
CREATE POLICY "Authenticated users can manage products" ON products 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Para categorías: permitir todo a usuarios autenticados
DROP POLICY IF EXISTS "Categories are viewable by everyone" ON categories;
CREATE POLICY "Categories are viewable by everyone" ON categories 
FOR SELECT USING (true);

DROP POLICY IF EXISTS "Authenticated users can manage categories" ON categories;
CREATE POLICY "Authenticated users can manage categories" ON categories 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Para user_roles: permitir acceso básico
DROP POLICY IF EXISTS "Users can view their own role" ON user_roles;
CREATE POLICY "Users can view their own role" ON user_roles 
FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own role" ON user_roles;
CREATE POLICY "Users can insert their own role" ON user_roles 
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Para storage: permitir acceso básico
DROP POLICY IF EXISTS "Product images are publicly accessible" ON storage.objects;
CREATE POLICY "Product images are publicly accessible" ON storage.objects 
FOR SELECT USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
CREATE POLICY "Authenticated users can upload images" ON storage.objects 
FOR INSERT WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

DROP POLICY IF EXISTS "Authenticated users can update images" ON storage.objects;
CREATE POLICY "Authenticated users can update images" ON storage.objects 
FOR UPDATE USING (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

DROP POLICY IF EXISTS "Authenticated users can delete images" ON storage.objects;
CREATE POLICY "Authenticated users can delete images" ON storage.objects 
FOR DELETE USING (
  bucket_id = 'product-images' 
  AND auth.uid() IS NOT NULL
);

-- 3. Verificar que las políticas están correctas
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  cmd,
  qual
FROM pg_policies 
WHERE tablename IN ('products', 'categories', 'user_roles')
ORDER BY tablename, policyname;
