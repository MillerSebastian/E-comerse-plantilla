import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import LoginModal from "./LoginModal";
import { showProductNotification } from "../../lib/notifications";

interface HeaderProps {
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onFavoritesClick: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onSearchChange,
  onCartClick,
  onFavoritesClick,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { user, signOut, isAdmin, loading } = useAuth();
  const { getTotalItems } = useCart();
  const { favorites } = useFavorites();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  const totalItems = getTotalItems();
  const totalFavorites = favorites.length;

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-amber-600">StyleStore</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <i className="bx bx-search absolute left-3 top-3 text-gray-400"></i>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Buscar productos..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {/* Favorites */}
              {!isAdmin && user && (
                <button
                  onClick={onFavoritesClick}
                  className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors"
                >
                  <i className="bx bx-heart text-xl"></i>
                  {totalFavorites > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {totalFavorites}
                    </span>
                  )}
                </button>
              )}

              {/* Cart */}
              {!isAdmin && (
                <button
                  onClick={onCartClick}
                  className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors"
                >
                  <i className="bx bx-shopping-bag text-xl"></i>
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </button>
              )}

              {/* User Menu */}
              {loading ? (
                <div className="animate-pulse bg-gray-200 rounded-full w-8 h-8"></div>
              ) : user ? (
                <div className="flex items-center space-x-2">
                  {user.user_metadata?.avatar_url && (
                    <img
                      src={user.user_metadata.avatar_url}
                      alt={user.user_metadata?.full_name || "User"}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  {isAdmin && (
                    <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                      Admin
                    </span>
                  )}
                  <span className="text-gray-700 font-medium">
                    {user.user_metadata?.full_name || user.email}
                  </span>
                  <button
                    onClick={async () => {
                      try {
                        await signOut();
                        showProductNotification.success(
                          "Sesión cerrada exitosamente"
                        );
                      } catch (error) {
                        console.error("Error al cerrar sesión:", error);
                        showProductNotification.error(
                          "Error al cerrar sesión. Inténtalo de nuevo."
                        );
                      }
                    }}
                    className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                    title="Cerrar sesión"
                  >
                    <i className="bx bx-log-out text-lg"></i>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-amber-600 transition-colors"
                >
                  <i className="bx bx-user text-xl"></i>
                  <span className="hidden sm:block">Iniciar Sesión</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
};

export default Header;
