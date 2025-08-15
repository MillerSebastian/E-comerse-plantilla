import React, { useState } from "react";
import { Product } from "../../types";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";
import {
  showProductNotification,
  showValidationNotification,
} from "../../lib/notifications";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  const resetSelections = () => {
    setSelectedSize("");
    setSelectedColor("");
    setQuantity(1);
  };

  React.useEffect(() => {
    if (isOpen && product) {
      resetSelections();
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const isProductFavorite = isFavorite(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      showValidationNotification.requiredSelection("talla y color");
      return;
    }

    addToCart(product, selectedSize, selectedColor, quantity);
    showProductNotification.addedToCart(product.name);
    onClose();
  };

  const handleFavoriteClick = async () => {
    if (!user) return;

    try {
      if (isProductFavorite) {
        await removeFromFavorites(product.id);
        showProductNotification.removedFromFavorites(product.name);
      } else {
        await addToFavorites(product);
        showProductNotification.addedToFavorites(product.name);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <i className="bx bx-x text-xl"></i>
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Product Image */}
            <div className="space-y-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-lg"
              />
              <div className="flex space-x-2">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={product.image}
                    alt={`${product.name} ${i}`}
                    className="w-20 h-20 object-cover rounded-lg border-2 border-transparent hover:border-amber-500 cursor-pointer"
                  />
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-amber-600 font-medium">
                    {product.category.name}
                  </span>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i key={star} className="bx bxs-star text-amber-400"></i>
                    ))}
                    <span className="text-sm text-gray-500 ml-2">
                      (127 reseñas)
                    </span>
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

                {user && (
                  <button
                    onClick={handleFavoriteClick}
                    className="flex items-center space-x-2 text-sm text-gray-600 hover:text-red-500 transition-colors mb-4"
                  >
                    <i
                      className={`bx ${
                        isProductFavorite
                          ? "bxs-heart text-red-500"
                          : "bx-heart"
                      } text-lg`}
                    ></i>
                    <span>
                      {isProductFavorite
                        ? "Quitar de favoritos"
                        : "Agregar a favoritos"}
                    </span>
                  </button>
                )}

                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="text-3xl font-bold text-amber-600">
                ${product.price.toFixed(2)}
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="font-semibold mb-3">Talla</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${
                        selectedSize === size
                          ? "border-amber-600 bg-amber-50 text-amber-600"
                          : "border-gray-300 hover:border-amber-600"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <h3 className="font-semibold mb-3">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-lg transition-colors ${
                        selectedColor === color
                          ? "border-amber-600 bg-amber-50 text-amber-600"
                          : "border-gray-300 hover:border-amber-600"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-semibold mb-3">Cantidad</h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 border border-gray-300 rounded hover:border-amber-600 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border border-gray-300 rounded bg-gray-50 min-w-16 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    className="px-3 py-1 border border-gray-300 rounded hover:border-amber-600 transition-colors"
                  >
                    +
                  </button>
                  <span className="text-sm text-gray-500">
                    Disponibles: {product.stock}
                  </span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`w-full py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors ${
                  product.stock === 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-amber-600 text-white hover:bg-amber-700"
                }`}
              >
                <i className="bx bx-shopping-bag text-lg"></i>
                <span>
                  {product.stock === 0 ? "Agotado" : "Agregar al Carrito"}
                </span>
              </button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <i className="bx bx-truck text-3xl text-amber-600 mb-2"></i>
                  <p className="text-sm text-gray-600">Envío gratis</p>
                </div>
                <div className="text-center">
                  <i className="bx bx-shield text-3xl text-amber-600 mb-2"></i>
                  <p className="text-sm text-gray-600">Garantía</p>
                </div>
                <div className="text-center">
                  <i className="bx bx-refresh text-3xl text-amber-600 mb-2"></i>
                  <p className="text-sm text-gray-600">Devoluciones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
