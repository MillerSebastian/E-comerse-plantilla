import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { Toaster } from "react-hot-toast";
import Header from "./components/common/Header";
import CartSidebar from "./components/common/CartSidebar";
import FavoritesSidebar from "./components/common/FavoritesSidebar";
import PWAInstallPrompt from "./components/common/PWAInstallPrompt";
import MobileOptimizations from "./components/common/MobileOptimizations";
import CategoryFilter from "./components/user/CategoryFilter";
import ProductGrid from "./components/user/ProductGrid";
import ProductModal from "./components/user/ProductModal";
import RelatedProducts from "./components/user/RelatedProducts";
import AdminSidebar from "./components/admin/AdminSidebar";
import Dashboard from "./components/admin/Dashboard";
import ProductList from "./components/admin/ProductList";
import ProductForm from "./components/admin/ProductForm";
import { getProducts, sampleProducts } from "./data/products";
import { getCategories, fallbackCategories } from "./data/categories";
import { createProduct, updateProduct, deleteProduct } from "./lib/products";
import { showProductNotification } from "./lib/notifications";
import { Product } from "./types";

function AppContent() {
  const { user, isAdmin, loading } = useAuth();
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [categories, setCategories] = useState(fallbackCategories);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCartSidebar, setShowCartSidebar] = useState(false);
  const [showFavoritesSidebar, setShowFavoritesSidebar] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  // Admin states
  const [adminView, setAdminView] = useState("dashboard");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Cargar datos desde Supabase
  useEffect(() => {
    const loadData = async () => {
      console.log("🔄 Iniciando carga de datos...");
      setDataLoading(true);

      // Timeout de seguridad (10 segundos)
      const timeoutId = setTimeout(() => {
        console.log("⏰ App.tsx: Timeout de seguridad activado");
        setDataLoading(false);
        setProducts(sampleProducts);
        setCategories(fallbackCategories);
      }, 10000);

      try {
        console.log("📡 Cargando productos y categorías desde Supabase...");
        console.log("🔍 App.tsx: Iniciando Promise.all...");

        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        // Limpiar timeout si se completó exitosamente
        clearTimeout(timeoutId);

        console.log("🔍 App.tsx: Promise.all completado");
        console.log("✅ Datos cargados:", {
          products: productsData.length,
          categories: categoriesData.length,
        });

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("❌ Error loading data:", error);
        // Limpiar timeout
        clearTimeout(timeoutId);
        // Usar datos de respaldo en caso de error
        console.log("🔄 Usando datos de respaldo...");
        setProducts(sampleProducts);
        setCategories(fallbackCategories);
      } finally {
        console.log("🏁 Finalizando carga de datos");
        setDataLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      !selectedCategory || product.category.id === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleFavoriteProductClick = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setShowProductModal(true);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (productId: string) => {
    console.log("🗑️ handleDeleteProduct: Iniciando eliminación...", productId);

    const result = await deleteProduct(productId);

    if (result.success) {
      setProducts((prev) => prev.filter((product) => product.id !== productId));
      showProductNotification.deleted("Producto");
    } else {
      console.error("❌ Error al eliminar producto:", result.error);
      showProductNotification.deleteError(result.error || "Error desconocido");
    }
  };

  const handleSaveProduct = async (
    productData: Omit<Product, "id" | "createdAt">
  ) => {
    console.log("💾 handleSaveProduct: Iniciando guardado...", productData);

    try {
      if (editingProduct) {
        // Update existing product
        const result = await updateProduct(editingProduct.id, productData);

        if (result.success && result.product) {
          setProducts((prev) =>
            prev.map((product) =>
              product.id === editingProduct.id ? result.product! : product
            )
          );
          showProductNotification.updated(result.product.name);
        } else {
          console.error("❌ Error al actualizar producto:", result.error);
          showProductNotification.updateError(
            result.error || "Error desconocido"
          );
          return;
        }
      } else {
        // Add new product
        const result = await createProduct(productData);

        if (result.success && result.product) {
          setProducts((prev) => [result.product!, ...prev]);
          showProductNotification.created(result.product.name);
        } else {
          console.error("❌ Error al crear producto:", result.error);
          showProductNotification.createError(
            result.error || "Error desconocido"
          );
          return;
        }
      }

      setShowProductForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error("❌ Error inesperado en handleSaveProduct:", error);
      showProductNotification.createError(
        "Error inesperado al guardar producto"
      );
    }
  };

  const handleCheckout = () => {
    alert("Funcionalidad de checkout en desarrollo");
    setShowCartSidebar(false);
  };

  // Debug logs para entender el estado de carga
  console.log("🔍 Estado de carga:", {
    loading,
    dataLoading,
    user: !!user,
    isAdmin,
  });

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
          <p className="text-xs text-gray-400 mt-2">
            Auth: {loading ? "Cargando" : "Listo"} | Data:{" "}
            {dataLoading ? "Cargando" : "Listo"}
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          onSearchChange={setSearchQuery}
          onCartClick={() => setShowCartSidebar(true)}
          onFavoritesClick={() => setShowFavoritesSidebar(true)}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <ProductGrid
            products={filteredProducts}
            onProductClick={handleProductClick}
          />
        </main>

        <ProductModal
          product={selectedProduct}
          isOpen={showProductModal}
          onClose={() => setShowProductModal(false)}
        />

        {selectedProduct && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RelatedProducts
              currentProduct={selectedProduct}
              allProducts={filteredProducts}
              onProductClick={handleProductClick}
            />
          </div>
        )}

        <CartSidebar
          isOpen={showCartSidebar}
          onClose={() => setShowCartSidebar(false)}
          onCheckout={handleCheckout}
        />

        <FavoritesSidebar
          isOpen={showFavoritesSidebar}
          onClose={() => setShowFavoritesSidebar(false)}
          onProductClick={handleFavoriteProductClick}
        />
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        <AdminSidebar currentView={adminView} onViewChange={setAdminView} />

        <div className="flex-1 flex flex-col">
          <Header
            onSearchChange={setSearchQuery}
            onCartClick={() => {}}
            onFavoritesClick={() => {}}
          />

          <main className="flex-1 overflow-y-auto">
            {adminView === "dashboard" && <Dashboard products={products} />}

            {adminView === "products" && (
              <ProductList
                products={products}
                onEditProduct={handleEditProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}

            {adminView === "add-product" && (
              <div className="p-6">
                <button
                  onClick={() => setShowProductForm(true)}
                  className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-medium"
                >
                  Agregar Nuevo Producto
                </button>
              </div>
            )}

            {adminView === "orders" && (
              <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                  Pedidos
                </h1>
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <p className="text-gray-500">Funcionalidad en desarrollo</p>
                </div>
              </div>
            )}

            {adminView === "settings" && (
              <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                  Configuración
                </h1>
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <p className="text-gray-500">
                    Configuraciones del sistema en desarrollo
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>

        <ProductForm
          product={editingProduct}
          categories={categories}
          isOpen={showProductForm}
          onClose={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      </div>
    );
  }

  // Regular user view
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearchChange={setSearchQuery}
        onCartClick={() => setShowCartSidebar(true)}
        onFavoritesClick={() => setShowFavoritesSidebar(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <ProductGrid
          products={filteredProducts}
          onProductClick={handleProductClick}
        />
      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
      />

      {selectedProduct && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RelatedProducts
            currentProduct={selectedProduct}
            allProducts={filteredProducts}
            onProductClick={handleProductClick}
          />
        </div>
      )}

      <CartSidebar
        isOpen={showCartSidebar}
        onClose={() => setShowCartSidebar(false)}
        onCheckout={handleCheckout}
      />

      <FavoritesSidebar
        isOpen={showFavoritesSidebar}
        onClose={() => setShowFavoritesSidebar(false)}
        onProductClick={handleFavoriteProductClick}
      />

      <PWAInstallPrompt />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <AppContent />
          <MobileOptimizations />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
                borderRadius: "12px",
                padding: "16px",
                fontSize: "14px",
                fontWeight: "500",
              },
              success: {
                iconTheme: {
                  primary: "#10B981",
                  secondary: "#fff",
                },
              },
              error: {
                iconTheme: {
                  primary: "#EF4444",
                  secondary: "#fff",
                },
              },
              loading: {
                iconTheme: {
                  primary: "#F59E0B",
                  secondary: "#fff",
                },
              },
            }}
          />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
