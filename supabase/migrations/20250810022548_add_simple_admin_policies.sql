-- Agregar políticas de administrador simplificadas
-- Para productos: permitir inserción, actualización y eliminación a usuarios autenticados
-- (Por ahora, asumimos que solo los admins tendrán acceso a estas funciones desde la UI)
CREATE POLICY "Authenticated users can manage products" ON products 
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Para categorías: permitir inserción, actualización y eliminación a usuarios autenticados
CREATE POLICY "Authenticated users can manage categories" ON categories 
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Para user_roles: permitir inserción a usuarios autenticados (para crear roles por defecto)
CREATE POLICY "Authenticated users can insert roles" ON user_roles 
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Para storage: permitir subida de imágenes a usuarios autenticados
CREATE POLICY "Authenticated users can upload images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'product-images' AND 
    auth.uid() IS NOT NULL
  );

-- Para storage: permitir actualización y eliminación de imágenes a usuarios autenticados
CREATE POLICY "Authenticated users can manage images" ON storage.objects
  FOR ALL USING (
    bucket_id = 'product-images' AND 
    auth.uid() IS NOT NULL
  );

