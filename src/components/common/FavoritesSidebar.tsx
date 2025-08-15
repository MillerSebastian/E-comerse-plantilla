import React from 'react';
import { useFavorites } from '../../context/FavoritesContext';

interface FavoritesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (productId: string) => void;
}

const FavoritesSidebar: React.FC<FavoritesSidebarProps> = ({ 
  isOpen, 
  onClose, 
  onProductClick 
}) => {
  const { favorites, removeFromFavorites, loading } = useFavorites();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold flex items-center space-x-2">
              <i className='bx bx-heart text-red-500'></i>
              <span>Mis Favoritos</span>
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <i className='bx bx-x text-xl'></i>
            </button>
          </div>

          {/* Favorites List */}
          <div className="flex-1 overflow-y-auto p-6">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
              </div>
            ) : favorites.length === 0 ? (
              <div className="text-center py-12">
                <i className='bx bx-heart text-6xl text-gray-300 mb-4'></i>
                <p className="text-gray-500">No tienes productos favoritos</p>
                <p className="text-sm text-gray-400 mt-2">
                  Agrega productos a favoritos para verlos aquí
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {favorites.map((product) => (
                  <div 
                    key={product.id} 
                    className="flex items-center space-x-4 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => {
                      onProductClick(product.id);
                      onClose();
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                      <p className="text-xs text-gray-500 flex items-center space-x-1 mt-1">
                        <span>{product.category.icon}</span>
                        <span>{product.category.name}</span>
                      </p>
                      <p className="text-sm font-semibold text-amber-600 mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromFavorites(product.id);
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <i className='bx bx-trash text-lg'></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoritesSidebar;