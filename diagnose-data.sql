-- Script de diagnóstico para verificar datos en las tablas

-- 1. Verificar si hay productos
SELECT 
  COUNT(*) as total_products,
  'products' as table_name
FROM products
UNION ALL
SELECT 
  COUNT(*) as total_products,
  'categories' as table_name
FROM categories
UNION ALL
SELECT 
  COUNT(*) as total_products,
  'user_roles' as table_name
FROM user_roles;

-- 2. Ver algunos productos de ejemplo
SELECT 
  id,
  name,
  price,
  category_id,
  created_at
FROM products
LIMIT 5;

-- 3. Ver algunas categorías de ejemplo
SELECT 
  id,
  name,
  slug,
  icon
FROM categories
LIMIT 5;

-- 4. Verificar la relación entre productos y categorías
SELECT 
  p.id as product_id,
  p.name as product_name,
  c.id as category_id,
  c.name as category_name
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LIMIT 10;


