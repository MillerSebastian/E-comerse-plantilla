-- Verificar que el usuario admin tenga el rol correcto
-- Usuario: e910ad45-c482-4e8e-87d0-9d41f227ed5d

-- 1. Verificar el rol actual del usuario admin
SELECT 
  ur.user_id,
  ur.role,
  au.email,
  ur.created_at
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
WHERE ur.user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 2. Si no es admin, asignarlo
UPDATE user_roles 
SET role = 'admin' 
WHERE user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 3. Verificar que se aplicó correctamente
SELECT 
  ur.user_id,
  ur.role,
  au.email
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
WHERE ur.user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 4. Ver todos los usuarios y sus roles
SELECT 
  ur.user_id,
  ur.role,
  au.email,
  ur.created_at
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
ORDER BY ur.created_at DESC;

