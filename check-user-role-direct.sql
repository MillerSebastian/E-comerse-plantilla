-- Verificar directamente el rol del usuario admin
-- Usuario: e910ad45-c482-4e8e-87d0-9d41f227ed5d

-- 1. Verificar que el usuario existe en auth.users
SELECT 
  'auth.users' as table_name,
  id,
  email,
  created_at
FROM auth.users 
WHERE id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 2. Verificar que el usuario tiene rol en user_roles
SELECT 
  'user_roles' as table_name,
  user_id,
  role,
  created_at
FROM user_roles 
WHERE user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 3. Verificar las políticas RLS en user_roles
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'user_roles';

-- 4. Verificar si RLS está habilitado en user_roles
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables 
WHERE tablename = 'user_roles';

-- 5. Probar consulta directa (esto simula lo que hace la aplicación)
-- Esta consulta debería funcionar si las políticas están bien configuradas
SELECT 
  'Test query' as test_type,
  user_id,
  role
FROM user_roles 
WHERE user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';


