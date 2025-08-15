-- Script para asignar rol de administrador
-- Usuario: e910ad45-c482-4e8e-87d0-9d41f227ed5d

-- 1. Ver usuarios existentes y sus roles
SELECT 
  ur.user_id,
  ur.role,
  au.email,
  au.created_at
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
ORDER BY ur.created_at DESC;

-- 2. Asignar rol de admin al usuario específico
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

-- 4. Si el usuario no tiene rol, insertarlo
INSERT INTO user_roles (user_id, role) 
VALUES ('e910ad45-c482-4e8e-87d0-9d41f227ed5d', 'admin')
ON CONFLICT (user_id) 
DO UPDATE SET role = 'admin';
