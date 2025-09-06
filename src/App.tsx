// src/App.tsx

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { MainLayout } from "./components/layout/MainLayout";
import { Login } from "./pages/Login/Login";
import { Dashboard } from "./pages/Dashboard/Dashboard";

// Importaciones de páginas (placeholder por ahora)
const ProductsPlaceholder = () => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold text-gray-900 mb-4">Productos</h1>
    <p className="text-gray-600">Esta página se implementará a continuación</p>
  </div>
);

const SalesPlaceholder = () => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold text-gray-900 mb-4">Ventas</h1>
    <p className="text-gray-600">Esta página se implementará a continuación</p>
  </div>
);

const InventoryPlaceholder = () => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold text-gray-900 mb-4">Inventario</h1>
    <p className="text-gray-600">Esta página se implementará a continuación</p>
  </div>
);

const SettingsPlaceholder = () => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold text-gray-900 mb-4">Configuración</h1>
    <p className="text-gray-600">Esta página se implementará a continuación</p>
  </div>
);

// Configuración de React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutos
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Ruta pública de login */}
              <Route path="/login" element={<Login />} />

              {/* Rutas protegidas */}
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route
                          path="/products"
                          element={<ProductsPlaceholder />}
                        />
                        <Route path="/sales" element={<SalesPlaceholder />} />
                        <Route
                          path="/inventory"
                          element={<InventoryPlaceholder />}
                        />
                        <Route
                          path="/settings"
                          element={<SettingsPlaceholder />}
                        />

                        {/* Ruta 404 */}
                        <Route
                          path="*"
                          element={
                            <div className="p-8 text-center">
                              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                                Página no encontrada
                              </h1>
                              <p className="text-gray-600">
                                La página que buscas no existe
                              </p>
                            </div>
                          }
                        />
                      </Routes>
                    </MainLayout>
                  </ProtectedRoute>
                }
              />
            </Routes>

            {/* Toast notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: "#363636",
                  color: "#fff",
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: "#10b981",
                    secondary: "#fff",
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: "#ef4444",
                    secondary: "#fff",
                  },
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
