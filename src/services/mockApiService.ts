// src/services/mockApiService.ts
// Servicio que simula las llamadas a la API usando datos mock

import {
  LoginRequest,
  LoginResponse,
  ProductFilters,
  PaginatedResponse,
  ProductWithCategory,
} from "../types";
import {
  mockUser,
  mockDashboardStats,
  mockCategories,
  mockProducts,
  mockTopProducts,
  mockRecentSales,
  mockAlerts,
  delay,
} from "./mockData";
import toast from "react-hot-toast";

// Simular autenticación
export const mockAuthService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    await delay(1000); // Simular delay de red

    // Simular validación de credenciales
    if (
      credentials.email === "admin@test.com" &&
      credentials.password === "admin123"
    ) {
      const response = {
        user: mockUser,
        token: "mock-jwt-token-12345",
        expiresIn: "24h",
      };

      // Guardar en localStorage como haría el servicio real
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      toast.success("¡Bienvenido! (Datos simulados)");
      return response;
    }

    // Otros usuarios de prueba
    if (
      credentials.email === "empleado@test.com" &&
      credentials.password === "empleado123"
    ) {
      const employeeUser = {
        ...mockUser,
        role: "employee" as const,
        name: "Empleado Test",
      };
      const response = {
        user: employeeUser,
        token: "mock-jwt-token-employee",
        expiresIn: "24h",
      };

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      toast.success("¡Bienvenido Empleado! (Datos simulados)");
      return response;
    }

    throw new Error("Credenciales inválidas");
  },

  async logout(): Promise<void> {
    await delay(500);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Sesión cerrada (Simulado)");
  },

  async getProfile() {
    await delay(500);
    const userStr = localStorage.getItem("user");
    if (!userStr) throw new Error("No hay sesión activa");
    return JSON.parse(userStr);
  },

  isAuthenticated(): boolean {
    return !!(localStorage.getItem("token") && localStorage.getItem("user"));
  },

  getCurrentUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },
};

// Simular productos
export const mockProductService = {
  async getProducts(
    filters: ProductFilters = {}
  ): Promise<PaginatedResponse<ProductWithCategory>> {
    await delay(800); // Simular delay de red

    let filteredProducts = [...mockProducts];

    // Aplicar filtros
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.sku.toLowerCase().includes(searchLower) ||
          p.category_name.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category_id) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category_id === filters.category_id
      );
    }

    if (filters.low_stock) {
      filteredProducts = filteredProducts.filter(
        (p) => p.current_stock <= p.min_stock
      );
    }

    if (filters.is_active !== undefined) {
      filteredProducts = filteredProducts.filter(
        (p) => p.is_active === filters.is_active
      );
    }

    // Paginación
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    return {
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total: filteredProducts.length,
        total_pages: Math.ceil(filteredProducts.length / limit),
        has_next: endIndex < filteredProducts.length,
        has_prev: page > 1,
      },
    };
  },

  async searchProducts(query: string): Promise<ProductWithCategory[]> {
    await delay(500);
    const searchLower = query.toLowerCase();
    return mockProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.sku.toLowerCase().includes(searchLower)
      )
      .slice(0, 10); // Máximo 10 resultados para búsqueda
  },

  async getProductById(id: string): Promise<ProductWithCategory> {
    await delay(500);
    const product = mockProducts.find((p) => p.id === id);
    if (!product) throw new Error("Producto no encontrado");
    return product;
  },

  async createProduct(data: any): Promise<ProductWithCategory> {
    await delay(1000);
    const newProduct: ProductWithCategory = {
      id: Date.now().toString(),
      ...data,
      category_name:
        mockCategories.find((c) => c.id === data.category_id)?.name ||
        "Sin categoría",
      current_stock: data.current_stock || 0,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    mockProducts.push(newProduct);
    toast.success("Producto creado (Simulado)");
    return newProduct;
  },

  async updateProduct(id: string, data: any): Promise<ProductWithCategory> {
    await delay(1000);
    const index = mockProducts.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Producto no encontrado");

    mockProducts[index] = {
      ...mockProducts[index],
      ...data,
      updated_at: new Date().toISOString(),
    };

    toast.success("Producto actualizado (Simulado)");
    return mockProducts[index];
  },

  async deleteProduct(id: string): Promise<void> {
    await delay(1000);
    const index = mockProducts.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Producto no encontrado");

    mockProducts[index].is_active = false;
    toast.success("Producto eliminado (Simulado)");
  },

  async getLowStockAlerts() {
    await delay(500);
    return mockAlerts;
  },
};

// Simular categorías
export const mockCategoryService = {
  async getCategories() {
    await delay(500);
    return mockCategories;
  },

  async createCategory(data: { name: string; description?: string }) {
    await delay(1000);
    const newCategory = {
      id: Date.now().toString(),
      ...data,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    mockCategories.push(newCategory);
    toast.success("Categoría creada (Simulado)");
    return newCategory;
  },
};

// Simular dashboard
export const mockDashboardService = {
  async getDashboardStats() {
    await delay(1000);
    return mockDashboardStats;
  },

  async getTopProducts() {
    await delay(800);
    return mockTopProducts;
  },

  async getAlerts() {
    await delay(600);
    return mockAlerts;
  },
};

// Simular ventas
export const mockSalesService = {
  async getRecentSales() {
    await delay(700);
    return mockRecentSales;
  },
};
