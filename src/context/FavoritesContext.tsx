import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";
import { Product } from "../types";

interface FavoritesContextType {
  favorites: Product[];
  loading: boolean;
  addToFavorites: (product: Product) => Promise<void>;
  removeFromFavorites: (productId: string) => Promise<void>;
  isFavorite: (productId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    console.log("🔍 FavoritesContext: useEffect triggered, user:", !!user);
    if (user) {
      loadFavorites();
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;

    console.log("🔍 FavoritesContext: Iniciando carga de favoritos");
    setLoading(true);

    // Timeout de seguridad (5 segundos)
    const timeoutId = setTimeout(() => {
      console.log("⏰ FavoritesContext: Timeout de seguridad activado");
      setFavorites([]);
      setLoading(false);
    }, 5000);

    try {
      console.log(
        "🔍 FavoritesContext: Cargando favoritos para usuario:",
        user.id
      );

      console.log("📡 FavoritesContext: Consultando tabla favorites...");
      const { data, error } = await supabase
        .from("favorites")
        .select("product_id")
        .eq("user_id", user.id);

      // Limpiar timeout si se completó exitosamente
      clearTimeout(timeoutId);

      if (error) {
        console.error("❌ FavoritesContext: Error cargando favoritos:", error);
        throw error;
      }

      console.log("🔍 FavoritesContext: IDs de favoritos:", data);

      const favoriteProductIds = data?.map((item) => item.product_id) || [];
      console.log("🔍 FavoritesContext: IDs procesados:", favoriteProductIds);

      const favoriteProducts = favoriteProductIds.map((id) => ({
        id,
        name: "",
        price: 0,
        description: "",
        image: "",
        sizes: [],
        colors: [],
        stock: 0,
        featured: false,
        createdAt: "",
        category: {
          id: "",
          name: "",
          slug: "",
          icon: "",
        },
      }));

      setFavorites(favoriteProducts);
      console.log("✅ FavoritesContext: Favoritos cargados exitosamente");
    } catch (error) {
      console.error("❌ FavoritesContext: Error loading favorites:", error);
      clearTimeout(timeoutId);
      setFavorites([]);
    } finally {
      console.log("🏁 FavoritesContext: Finalizando carga de favoritos");
      setLoading(false);
    }
  };

  const addToFavorites = async (product: Product) => {
    if (!user) return;

    try {
      const { error } = await supabase.from("favorites").insert({
        user_id: user.id,
        product_id: product.id,
      });

      if (error) throw error;

      setFavorites((prev) => [...prev, product]);
    } catch (error) {
      console.error("Error adding to favorites:", error);
      throw error;
    }
  };

  const removeFromFavorites = async (productId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("product_id", productId);

      if (error) throw error;

      setFavorites((prev) =>
        prev.filter((product) => product.id !== productId)
      );
    } catch (error) {
      console.error("Error removing from favorites:", error);
      throw error;
    }
  };

  const isFavorite = (productId: string) => {
    return favorites.some((product) => product.id === productId);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
