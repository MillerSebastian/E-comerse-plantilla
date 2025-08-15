import { Product } from '../types';
import { supabase } from '../lib/supabase';

// Datos de respaldo en caso de que no se pueda conectar a Supabase
export const fallbackProducts: Product[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'Zapatos de Tacón Elegantes',
    price: 89.99,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Zapatos',
      slug: 'zapatos',
      icon: '👠'
    },
    description: 'Zapatos de tacón alto con diseño elegante, perfectos para ocasiones especiales.',
    image: 'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: ['Negro', 'Beige', 'Rojo'],
    stock: 25,
    featured: true,
    createdAt: '2024-01-15'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'Pantalones Casuales',
    price: 45.50,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440002',
      name: 'Pantalones',
      slug: 'pantalones',
      icon: '👖'
    },
    description: 'Pantalones cómodos para el día a día, fabricados con materiales de alta calidad.',
    image: 'https://images.pexels.com/photos/914668/pexels-photo-914668.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Azul', 'Negro', 'Beige'],
    stock: 40,
    featured: false,
    createdAt: '2024-01-14'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'Suéter de Lana Premium',
    price: 75.00,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440003',
      name: 'Suéteres',
      slug: 'sueteres',
      icon: '🧥'
    },
    description: 'Suéter tejido a mano con lana de alta calidad, suave y abrigador.',
    image: 'https://images.pexels.com/photos/6764045/pexels-photo-6764045.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gris', 'Beige', 'Azul marino'],
    stock: 18,
    featured: true,
    createdAt: '2024-01-13'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    name: 'Vestido Floral Elegante',
    price: 65.99,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440004',
      name: 'Vestidos',
      slug: 'vestidos',
      icon: '👗'
    },
    description: 'Vestido con estampado floral, ideal para primavera y verano.',
    image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Floral Rosa', 'Floral Azul', 'Floral Verde'],
    stock: 22,
    featured: true,
    createdAt: '2024-01-12'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    name: 'Bolso de Cuero Genuino',
    price: 120.00,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440005',
      name: 'Bolsos',
      slug: 'bolsos',
      icon: '👜'
    },
    description: 'Bolso artesanal de cuero genuino, duradero y con diseño atemporal.',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['Único'],
    colors: ['Negro', 'Marrón', 'Cognac'],
    stock: 15,
    featured: false,
    createdAt: '2024-01-11'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    name: 'Sneakers Deportivos',
    price: 85.00,
    category: {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Zapatos',
      slug: 'zapatos',
      icon: '👠'
    },
    description: 'Zapatillas deportivas cómodas para uso diario y actividades físicas.',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    sizes: ['36', '37', '38', '39', '40', '41', '42'],
    colors: ['Blanco', 'Negro', 'Gris'],
    stock: 35,
    featured: false,
    createdAt: '2024-01-10'
  }
];

// Función para obtener productos desde Supabase
export const getProducts = async (): Promise<Product[]> => {
  console.log("🔄 getProducts: Iniciando...");
  try {
    console.log("📡 getProducts: Consultando Supabase...");
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name,
          slug,
          icon
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ getProducts: Error de Supabase:', error);
      console.log("🔄 getProducts: Usando datos de respaldo");
      return fallbackProducts;
    }

    console.log("✅ getProducts: Datos recibidos:", data?.length || 0);
    console.log("🔍 getProducts: Datos crudos:", data);

    // Transformar los datos para que coincidan con la interfaz Product
    const products = data?.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: {
        id: item.categories.id,
        name: item.categories.name,
        slug: item.categories.slug,
        icon: item.categories.icon
      },
      description: item.description,
      image: item.image,
      sizes: item.sizes,
      colors: item.colors,
      stock: item.stock,
      featured: item.featured,
      createdAt: item.created_at
    })) || [];

    console.log("✅ getProducts: Productos transformados:", products.length);
    return products;
  } catch (error) {
    console.error('❌ getProducts: Error general:', error);
    console.log("🔄 getProducts: Usando datos de respaldo por error");
    return fallbackProducts;
  }
};

// Exportar los productos por defecto para compatibilidad
export const sampleProducts = fallbackProducts;