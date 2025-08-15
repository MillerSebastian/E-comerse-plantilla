import { supabase } from './supabase';

// Función para obtener información del usuario actual
export const getCurrentUserInfo = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.log('❌ No hay usuario autenticado');
      return null;
    }

    console.log('👤 Información del usuario actual:');
    console.log('   ID:', user.id);
    console.log('   Email:', user.email);
    console.log('   Nombre:', user.user_metadata?.full_name);
    
    return user;
  } catch (error) {
    console.error('❌ Error obteniendo información del usuario:', error);
    return null;
  }
};

// Función para verificar el rol actual del usuario
export const checkUserRole = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .single();

    if (error) {
      console.log('❌ Error verificando rol:', error);
      return null;
    }

    console.log('🎭 Rol actual del usuario:', data.role);
    return data.role;
  } catch (error) {
    console.error('❌ Error en checkUserRole:', error);
    return null;
  }
};

// Función para asignar rol de admin (solo para desarrollo)
export const assignAdminRole = async (userId: string) => {
  try {
    console.log('🔧 Asignando rol de admin a:', userId);
    
    const { error } = await supabase
      .from('user_roles')
      .upsert({ user_id: userId, role: 'admin' });

    if (error) {
      console.error('❌ Error asignando rol de admin:', error);
      return false;
    }

    console.log('✅ Rol de admin asignado correctamente');
    return true;
  } catch (error) {
    console.error('❌ Error en assignAdminRole:', error);
    return false;
  }
};

// Función completa para facilitar el proceso
export const setupAdminUser = async () => {
  console.log('🚀 Iniciando configuración de usuario admin...');
  
  const user = await getCurrentUserInfo();
  if (!user) return;

  const currentRole = await checkUserRole(user.id);
  console.log('📋 Rol actual:', currentRole);

  if (currentRole === 'admin') {
    console.log('✅ El usuario ya es admin');
    return;
  }

  const success = await assignAdminRole(user.id);
  if (success) {
    console.log('🎉 Usuario configurado como admin exitosamente');
    console.log('🔄 Recarga la página para ver los cambios');
  }
};

