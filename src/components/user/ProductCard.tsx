import React from "react";
import { Product } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { user } = useAuth();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const isProductFavorite = isFavorite(product.id);

  console.log("🔍 ProductCard:", {
    productId: product.id,
    productName: product.name,
    user: !!user,
    isProductFavorite,
    favoritesContext: !!useFavorites,
  });

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;

    try {
      if (isProductFavorite) {
        await removeFromFavorites(product.id);
      } else {
        await addToFavorites(product);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {user && (
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <i
              className={`bx ${
                isProductFavorite
                  ? "bxs-heart text-red-500"
                  : "bx-heart text-gray-400"
              } text-lg`}
            ></i>
          </button>
        )}
        {product.featured && (
          <div className="absolute top-2 left-2 bg-amber-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <i className="bx bx-star"></i>
            <span>Destacado</span>
          </div>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute bottom-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            ¡Pocos disponibles!
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Agotado</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-amber-600 font-medium flex items-center space-x-1">
            <span>{product.category.icon}</span>
            <span>{product.category.name}</span>
          </span>
          <div className="flex items-center space-x-1">
            <i className="bx bxs-star text-amber-400"></i>
            <span className="text-xs text-gray-500">4.5</span>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-amber-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500 flex items-center space-x-1">
              <i className="bx bx-package"></i>
              <span>Stock: {product.stock}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
