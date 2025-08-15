-- Insertar categorías de ejemplo
INSERT INTO categories (id, name, slug, icon) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Zapatos', 'zapatos', '👠'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Pantalones', 'pantalones', '👖'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Suéteres', 'sueteres', '🧥'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Vestidos', 'vestidos', '👗'),
  ('550e8400-e29b-41d4-a716-446655440005', 'Bolsos', 'bolsos', '👜');

-- Insertar productos de ejemplo
INSERT INTO products (id, name, price, category_id, description, image, sizes, colors, stock, featured, created_at) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Zapatos de Tacón Elegantes', 89.99, '550e8400-e29b-41d4-a716-446655440001', 'Zapatos de tacón alto con diseño elegante, perfectos para ocasiones especiales.', 'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['36', '37', '38', '39', '40', '41'], ARRAY['Negro', 'Beige', 'Rojo'], 25, true, '2024-01-15'),
  ('660e8400-e29b-41d4-a716-446655440002', 'Pantalones Casuales', 45.50, '550e8400-e29b-41d4-a716-446655440002', 'Pantalones cómodos para el día a día, fabricados con materiales de alta calidad.', 'https://images.pexels.com/photos/914668/pexels-photo-914668.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Azul', 'Negro', 'Beige'], 40, false, '2024-01-14'),
  ('660e8400-e29b-41d4-a716-446655440003', 'Suéter de Lana Premium', 75.00, '550e8400-e29b-41d4-a716-446655440003', 'Suéter tejido a mano con lana de alta calidad, suave y abrigador.', 'https://images.pexels.com/photos/6764045/pexels-photo-6764045.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Gris', 'Beige', 'Azul marino'], 18, true, '2024-01-13'),
  ('660e8400-e29b-41d4-a716-446655440004', 'Vestido Floral Elegante', 65.99, '550e8400-e29b-41d4-a716-446655440004', 'Vestido con estampado floral, ideal para primavera y verano.', 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['XS', 'S', 'M', 'L'], ARRAY['Floral Rosa', 'Floral Azul', 'Floral Verde'], 22, true, '2024-01-12'),
  ('660e8400-e29b-41d4-a716-446655440005', 'Bolso de Cuero Genuino', 120.00, '550e8400-e29b-41d4-a716-446655440005', 'Bolso artesanal de cuero genuino, duradero y con diseño atemporal.', 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Único'], ARRAY['Negro', 'Marrón', 'Cognac'], 15, false, '2024-01-11'),
  ('660e8400-e29b-41d4-a716-446655440006', 'Sneakers Deportivos', 85.00, '550e8400-e29b-41d4-a716-446655440001', 'Zapatillas deportivas cómodas para uso diario y actividades físicas.', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['36', '37', '38', '39', '40', '41', '42'], ARRAY['Blanco', 'Negro', 'Gris'], 35, false, '2024-01-10');

