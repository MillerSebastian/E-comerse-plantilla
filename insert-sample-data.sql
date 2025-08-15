-- Insertar datos de ejemplo si las tablas están vacías

-- 1. Insertar categorías
INSERT INTO categories (id, name, slug, icon) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Zapatos', 'zapatos', '👠'),
('550e8400-e29b-41d4-a716-446655440002', 'Pantalones', 'pantalones', '👖'),
('550e8400-e29b-41d4-a716-446655440003', 'Suéteres', 'sueteres', '🧥'),
('550e8400-e29b-41d4-a716-446655440004', 'Vestidos', 'vestidos', '👗'),
('550e8400-e29b-41d4-a716-446655440005', 'Bolsos', 'bolsos', '👜')
ON CONFLICT (id) DO NOTHING;

-- 2. Insertar productos
INSERT INTO products (id, name, price, category_id, description, image, sizes, colors, stock, featured) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Zapatos de Tacón Elegantes', 89.99, '550e8400-e29b-41d4-a716-446655440001', 'Zapatos elegantes de tacón alto, perfectos para ocasiones especiales.', 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['36', '37', '38', '39', '40'], ARRAY['Negro', 'Rojo', 'Dorado'], 25, true),
('550e8400-e29b-41d4-a716-446655440002', 'Pantalones Vaqueros Clásicos', 65.00, '550e8400-e29b-41d4-a716-446655440002', 'Pantalones vaqueros de alta calidad con un ajuste perfecto.', 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['28', '30', '32', '34', '36'], ARRAY['Azul', 'Negro', 'Gris'], 40, false),
('550e8400-e29b-41d4-a716-446655440003', 'Suéter de Lana Suave', 45.50, '550e8400-e29b-41d4-a716-446655440003', 'Suéter cálido y cómodo, ideal para el invierno.', 'https://images.pexels.com/photos/102129/pexels-photo-102129.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Gris', 'Negro', 'Azul Marino'], 30, true),
('550e8400-e29b-41d4-a716-446655440004', 'Vestido Floral de Verano', 75.00, '550e8400-e29b-41d4-a716-446655440004', 'Vestido ligero y fresco con estampado floral, perfecto para el verano.', 'https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['XS', 'S', 'M', 'L'], ARRAY['Floral Rosa', 'Floral Azul', 'Floral Verde'], 22, true),
('550e8400-e29b-41d4-a716-446655440005', 'Bolso de Cuero Genuino', 120.00, '550e8400-e29b-41d4-a716-446655440005', 'Bolso artesanal de cuero genuino, duradero y con diseño atemporal.', 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Único'], ARRAY['Negro', 'Marrón', 'Cognac'], 15, false),
('550e8400-e29b-41d4-a716-446655440006', 'Sneakers Deportivos', 85.00, '550e8400-e29b-41d4-a716-446655440001', 'Zapatillas deportivas cómodas para uso diario y actividades físicas.', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['36', '37', '38', '39', '40', '41', '42'], ARRAY['Blanco', 'Negro', 'Gris'], 35, false)
ON CONFLICT (id) DO NOTHING;

-- 3. Verificar que se insertaron los datos
SELECT 'Categorías insertadas:' as info;
SELECT COUNT(*) as total_categories FROM categories;

SELECT 'Productos insertados:' as info;
SELECT COUNT(*) as total_products FROM products;
