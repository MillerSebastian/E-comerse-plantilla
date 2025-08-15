import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface AuthContextType {
  user: User | null;
  userRole: "admin" | "user" | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<"admin" | "user" | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("🔍 AuthContext: Iniciando...");

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      console.log(
        "🔍 AuthContext: Sesión inicial:",
        session ? "Usuario encontrado" : "Sin usuario",
        "Error:",
        error
      );
      setUser(session?.user ?? null);
      if (session?.user) {
        console.log("🔍 AuthContext: Usuario encontrado, obteniendo rol...");
        getUserRole(session.user.id);
      } else {
        console.log("🔍 AuthContext: Sin usuario, finalizando carga");
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log(
        "🔍 AuthContext: Cambio de estado:",
        event,
        session ? "Usuario" : "Sin usuario"
      );

      if (event === "SIGNED_OUT") {
        console.log("🔍 AuthContext: Usuario cerró sesión");
        setUser(null);
        setUserRole(null);
        setLoading(false);
      } else if (session?.user) {
        console.log("🔍 AuthContext: Usuario autenticado, obteniendo rol...");
        setUser(session.user);
        await getUserRole(session.user.id);
      } else {
        console.log("🔍 AuthContext: Sin usuario");
        setUser(null);
        setUserRole(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Debug: Log cuando cambia el estado de loading
  useEffect(() => {
    console.log("🔍 AuthContext: Estado de loading cambiado:", loading);
  }, [loading]);

  const getUserRole = async (userId: string) => {
    let assignedRole: "admin" | "user" = "user";

    // Timeout de seguridad (5 segundos)
    const timeoutId = setTimeout(() => {
      console.log("⏰ getUserRole: Timeout de seguridad activado");
      setUserRole("user");
      setLoading(false);
    }, 5000);

    try {
      console.log("🔍 getUserRole: Iniciando para usuario:", userId);

      // SOLUCIÓN TEMPORAL: Forzar rol de admin para el usuario específico
      if (userId === "e910ad45-c482-4e8e-87d0-9d41f227ed5d") {
        console.log("🎭 SOLUCIÓN TEMPORAL: Asignando rol admin");
        assignedRole = "admin";
        setUserRole(assignedRole);
        clearTimeout(timeoutId);
        setLoading(false);
        return;
      }

      console.log("📡 getUserRole: Consultando tabla user_roles...");
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .single();

      // Limpiar timeout si se completó exitosamente
      clearTimeout(timeoutId);

      console.log("🔍 getUserRole: Respuesta de Supabase:", { data, error });

      if (error) {
        console.error("❌ Error fetching user role:", error);
        if (error.code === "PGRST116") {
          // No se encontró el rol, crear uno por defecto
          console.log("🔄 Usuario no tiene rol, creando rol por defecto");
          const { error: insertError } = await supabase
            .from("user_roles")
            .insert({ user_id: userId, role: "user" });

          if (!insertError) {
            console.log("✅ Rol de usuario creado correctamente");
            assignedRole = "user";
            setUserRole(assignedRole);
          } else {
            console.error("❌ Error creating user role:", insertError);
            assignedRole = "user";
            setUserRole(assignedRole);
          }
        } else {
          assignedRole = "user";
          setUserRole(assignedRole);
        }
      } else if (data) {
        console.log("🎭 Rol encontrado:", data.role);
        assignedRole = data.role as "admin" | "user";
        setUserRole(assignedRole);
      } else {
        console.log("⚠️ No se encontró rol y no hubo error");
        assignedRole = "user";
        setUserRole(assignedRole);
      }
    } catch (error) {
      console.error("❌ Error in getUserRole:", error);
      clearTimeout(timeoutId);
      assignedRole = "user";
      setUserRole(assignedRole);
    } finally {
      console.log("🏁 getUserRole: Finalizando, rol asignado:", assignedRole);
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      console.error("Error signing in with Google:", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      console.log("🔍 signOut: Iniciando cierre de sesión...");
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("❌ Error signing out:", error);
        throw error;
      }

      console.log("✅ signOut: Sesión cerrada exitosamente");

      // Limpiar estados locales
      setUser(null);
      setUserRole(null);
      setLoading(false);
    } catch (error) {
      console.error("❌ Error in signOut:", error);
      // Aún así, limpiar estados locales
      setUser(null);
      setUserRole(null);
      setLoading(false);
      throw error;
    }
  };

  const isAdmin = userRole === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole,
        loading,
        signInWithGoogle,
        signOut,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
