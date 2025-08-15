import { supabase } from './supabase';

// Función de debug para probar la consulta del rol
export const debugUserRole = async (userId: string) => {
  console.log("🔍 debugUserRole: Iniciando debug para usuario:", userId);
  
  try {
    // 1. Verificar que el usuario está autenticado
    const { data: { user } } = await supabase.auth.getUser();
    console.log("🔍 debugUserRole: Usuario autenticado:", user?.id);
    
    // 2. Probar consulta simple sin .single()
    console.log("🔍 debugUserRole: Probando consulta simple...");
    const { data: allRoles, error: allRolesError } = await supabase
      .from('user_roles')
      .select('*');
    
    console.log("🔍 debugUserRole: Todos los roles:", allRoles);
    console.log("🔍 debugUserRole: Error en consulta simple:", allRolesError);
    
    // 3. Probar consulta específica
    console.log("🔍 debugUserRole: Probando consulta específica...");
    const { data: specificRole, error: specificError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId);
    
    console.log("🔍 debugUserRole: Rol específico:", specificRole);
    console.log("🔍 debugUserRole: Error en consulta específica:", specificError);
    
    // 4. Probar consulta con .single()
    console.log("🔍 debugUserRole: Probando consulta con .single()...");
    const { data: singleRole, error: singleError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .single();
    
    console.log("🔍 debugUserRole: Rol único:", singleRole);
    console.log("🔍 debugUserRole: Error en consulta única:", singleError);
    
    return {
      user,
      allRoles,
      allRolesError,
      specificRole,
      specificError,
      singleRole,
      singleError
    };
    
  } catch (error) {
    console.error("❌ debugUserRole: Error general:", error);
    return { error };
  }
};


