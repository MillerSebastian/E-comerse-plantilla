-- Verificar el estado actual del usuario
-- Usuario: e910ad45-c482-4e8e-87d0-9d41f227ed5d

-- 1. Verificar si el usuario existe en auth.users
SELECT 
  id,
  email,
  created_at,
  user_metadata
FROM auth.users 
WHERE id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 2. Verificar si el usuario tiene un rol asignado
SELECT 
  user_id,
  role,
  created_at
FROM user_roles 
WHERE user_id = 'e910ad45-c482-4e8e-87d0-9d41f227ed5d';

-- 3. Ver todos los usuarios con sus roles
SELECT 
  ur.user_id,
  ur.role,
  au.email,
  ur.created_at
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
ORDER BY ur.created_at DESC;

-- 4. Si no tiene rol, insertarlo como admin
INSERT INTO user_roles (user_id, role) 
VALUES ('e910ad45-c482-4e8e-87d0-9d41f227ed5d', 'admin')
ON CONFLICT (user_id) 
DO UPDATE SET role = 'admin';
