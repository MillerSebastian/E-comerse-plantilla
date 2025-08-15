import { Category } from '../types';
import { supabase } from '../lib/supabase';

// Datos de respaldo en caso de que no se pueda conectar a Supabase
export const fallbackCategories: Category[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'Zapatos',
    slug: 'zapatos',
    icon: '👠'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'Pantalones',
    slug: 'pantalones',
    icon: '👖'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'Suéteres',
    slug: 'sueteres',
    icon: '🧥'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    name: 'Vestidos',
    slug: 'vestidos',
    icon: '👗'
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    name: 'Bolsos',
    slug: 'bolsos',
    icon: '👜'
  }
];

// Función para obtener categorías desde Supabase
export const getCategories = async (): Promise<Category[]> => {
  console.log("🔄 getCategories: Iniciando...");
  try {
    console.log("📡 getCategories: Consultando Supabase...");
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (error) {
      console.error('❌ getCategories: Error de Supabase:', error);
      console.log("🔄 getCategories: Usando datos de respaldo");
      return fallbackCategories;
    }

    console.log("✅ getCategories: Datos recibidos:", data?.length || 0);
    console.log("🔍 getCategories: Datos crudos:", data);
    return data || fallbackCategories;
  } catch (error) {
    console.error('❌ getCategories: Error general:', error);
    console.log("🔄 getCategories: Usando datos de respaldo por error");
    return fallbackCategories;
  }
};

// Exportar las categorías por defecto para compatibilidad
export const categories = fallbackCategories;