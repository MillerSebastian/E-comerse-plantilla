-- Eliminar las políticas problemáticas que causan recursión infinita
DROP POLICY IF EXISTS "Categories are editable by admins" ON categories;
DROP POLICY IF EXISTS "Products are editable by admins" ON products;
DROP POLICY IF EXISTS "Admins can view all roles" ON user_roles;
DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;

-- Las políticas de lectura pública ya existen, no las recreamos
-- CREATE POLICY "Categories are viewable by everyone" ON categories FOR SELECT USING (true);
-- CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

-- Para user_roles: solo el usuario puede ver su propio rol (ya existe, no la recreamos)
-- CREATE POLICY "Users can view their own role" ON user_roles FOR SELECT USING (auth.uid() = user_id);

-- Para storage: solo lectura pública (ya existe, no la recreamos)
-- CREATE POLICY "Product images are publicly accessible" ON storage.objects
--   FOR SELECT USING (bucket_id = 'product-images');

-- Las políticas para favoritos ya existen y están bien
-- CREATE POLICY "Users can view their own favorites" ON favorites FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Users can insert their own favorites" ON favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
-- CREATE POLICY "Users can delete their own favorites" ON favorites FOR DELETE USING (auth.uid() = user_id);
