// src/services/api.ts

import axios, { AxiosResponse } from "axios";
import toast from "react-hot-toast";
import {
  ApiResponse,
  PaginatedResponse,
  LoginRequest,
  LoginResponse,
  User,
  Product,
  ProductWithCategory,
  CreateProductData,
  Category,
  Sale,
  SaleWithItems,
  CreateSaleRequest,
  InventoryMovement,
  InventoryMovementWithDetails,
  DashboardStats,
  TopProduct,
  RecentSale,
  InventoryAlert,
  ProductFilters,
  SaleFilters,
} from "../types";

// Configuración base del API
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 segundos
});

// ==================== INTERCEPTORES ====================

// Request interceptor - agregar token automáticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - manejo de errores global
api.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    return response;
  },
  (error) => {
    // Manejo de errores de red
    if (!error.response) {
      toast.error(
        "Error de conexión. Verifica que el servidor esté funcionando."
      );
      return Promise.reject(error);
    }

    const { status, data } = error.response;

    // Token expirado o inválido
    if (status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
      toast.error("Sesión expirada. Por favor, inicia sesión nuevamente.");
      return Promise.reject(error);
    }

    // Mostrar mensaje de error del servidor
    const errorMessage = data?.message || "Ha ocurrido un error inesperado";
    toast.error(errorMessage);

    return Promise.reject(error);
  }
);

// ==================== SERVICIOS DE AUTENTICACIÓN ====================

export const authService = {
  // Login
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<ApiResponse<LoginResponse>>(
      "/auth/login",
      credentials
    );

    if (response.data.success && response.data.data) {
      // Guardar token y usuario en localStorage
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
      toast.success("¡Bienvenido!");
      return response.data.data;
    }

    throw new Error(response.data.message || "Error en el login");
  },

  // Logout
  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // Continuar con logout local aunque falle el servidor
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.success("Sesión cerrada correctamente");
    }
  },

  // Obtener perfil actual
  async getProfile(): Promise<User> {
    const response = await api.get<ApiResponse<User>>("/auth/me");
    return response.data.data!;
  },

  // Verificar si hay sesión activa
  isAuthenticated(): boolean {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    return !!(token && user);
  },

  // Obtener usuario actual del localStorage
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },
};

// ==================== SERVICIOS DE PRODUCTOS ====================

export const productService = {
  // Obtener productos con filtros
  async getProducts(
    filters: ProductFilters = {}
  ): Promise<PaginatedResponse<ProductWithCategory>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value.toString());
      }
    });

    const response = await api.get<ApiResponse<ProductWithCategory[]>>(
      `/products?${params}`
    );
    return {
      data: response.data.data || [],
      pagination: (response.data as any).pagination || {
        page: 1,
        limit: 10,
        total: 0,
        total_pages: 0,
        has_next: false,
        has_prev: false,
      },
    };
  },

  // Obtener producto por ID
  async getProductById(id: string): Promise<ProductWithCategory> {
    const response = await api.get<ApiResponse<ProductWithCategory>>(
      `/products/${id}`
    );
    return response.data.data!;
  },

  // Buscar productos
  async searchProducts(query: string): Promise<ProductWithCategory[]> {
    const response = await api.get<ApiResponse<ProductWithCategory[]>>(
      `/products/search?q=${encodeURIComponent(query)}`
    );
    return response.data.data || [];
  },

  // Obtener producto por SKU
  async getProductBySku(sku: string): Promise<ProductWithCategory> {
    const response = await api.get<ApiResponse<ProductWithCategory>>(
      `/products/sku/${sku}`
    );
    return response.data.data!;
  },

  // Obtener producto por código de barras
  async getProductByBarcode(barcode: string): Promise<ProductWithCategory> {
    const response = await api.get<ApiResponse<ProductWithCategory>>(
      `/products/barcode/${barcode}`
    );
    return response.data.data!;
  },

  // Crear producto
  async createProduct(data: CreateProductData): Promise<ProductWithCategory> {
    const response = await api.post<ApiResponse<ProductWithCategory>>(
      "/products",
      data
    );
    toast.success("Producto creado exitosamente");
    return response.data.data!;
  },

  // Actualizar producto
  async updateProduct(
    id: string,
    data: Partial<CreateProductData>
  ): Promise<ProductWithCategory> {
    const response = await api.put<ApiResponse<ProductWithCategory>>(
      `/products/${id}`,
      data
    );
    toast.success("Producto actualizado exitosamente");
    return response.data.data!;
  },

  // Eliminar producto
  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
    toast.success("Producto eliminado exitosamente");
  },

  // Obtener alertas de stock bajo
  async getLowStockAlerts(): Promise<InventoryAlert[]> {
    const response = await api.get<ApiResponse<InventoryAlert[]>>(
      "/products/alerts"
    );
    return response.data.data || [];
  },
};

// ==================== SERVICIOS DE CATEGORÍAS ====================

export const categoryService = {
  // Obtener todas las categorías
  async getCategories(): Promise<Category[]> {
    const response = await api.get<ApiResponse<Category[]>>(
      "/products/categories/all"
    );
    return response.data.data || [];
  },

  // Crear categoría
  async createCategory(data: {
    name: string;
    description?: string;
  }): Promise<Category> {
    const response = await api.post<ApiResponse<Category>>(
      "/products/categories",
      data
    );
    toast.success("Categoría creada exitosamente");
    return response.data.data!;
  },
};

// ==================== SERVICIOS DE VENTAS ====================

export const salesService = {
  // Obtener ventas
  async getSales(
    filters: SaleFilters = {}
  ): Promise<PaginatedResponse<SaleWithItems>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value.toString());
      }
    });

    const response = await api.get<ApiResponse<SaleWithItems[]>>(
      `/sales?${params}`
    );
    return {
      data: response.data.data || [],
      pagination: (response.data as any).pagination || {
        page: 1,
        limit: 10,
        total: 0,
        total_pages: 0,
        has_next: false,
        has_prev: false,
      },
    };
  },

  // Crear venta
  async createSale(data: CreateSaleRequest): Promise<SaleWithItems> {
    const response = await api.post<ApiResponse<SaleWithItems>>("/sales", data);
    toast.success("Venta registrada exitosamente");
    return response.data.data!;
  },

  // Obtener venta por ID
  async getSaleById(id: string): Promise<SaleWithItems> {
    const response = await api.get<ApiResponse<SaleWithItems>>(`/sales/${id}`);
    return response.data.data!;
  },

  // Cancelar venta
  async cancelSale(id: string): Promise<void> {
    await api.put(`/sales/${id}/cancel`);
    toast.success("Venta cancelada exitosamente");
  },

  // Obtener ventas recientes
  async getRecentSales(limit = 10): Promise<RecentSale[]> {
    const response = await api.get<ApiResponse<RecentSale[]>>(
      `/sales/recent?limit=${limit}`
    );
    return response.data.data || [];
  },
};

// ==================== SERVICIOS DE INVENTARIO ====================

export const inventoryService = {
  // Obtener movimientos
  async getMovements(
    filters: any = {}
  ): Promise<PaginatedResponse<InventoryMovementWithDetails>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value.toString());
      }
    });

    const response = await api.get<ApiResponse<InventoryMovementWithDetails[]>>(
      `/inventory/movements?${params}`
    );
    return {
      data: response.data.data || [],
      pagination: (response.data as any).pagination || {
        page: 1,
        limit: 10,
        total: 0,
        total_pages: 0,
        has_next: false,
        has_prev: false,
      },
    };
  },

  // Ajustar stock
  async adjustStock(data: {
    product_id: string;
    new_quantity: number;
    reason: string;
  }): Promise<InventoryMovementWithDetails> {
    const response = await api.post<ApiResponse<InventoryMovementWithDetails>>(
      "/inventory/adjust",
      data
    );
    toast.success("Stock ajustado exitosamente");
    return response.data.data!;
  },

  // Obtener stock actual
  async getCurrentStock(): Promise<any[]> {
    const response = await api.get<ApiResponse<any[]>>("/inventory/stock");
    return response.data.data || [];
  },
};

// ==================== SERVICIOS DE DASHBOARD ====================

export const dashboardService = {
  // Obtener estadísticas del dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await api.get<ApiResponse<DashboardStats>>(
      "/dashboard/stats"
    );
    return response.data.data!;
  },

  // Obtener productos más vendidos
  async getTopProducts(days = 30, limit = 10): Promise<TopProduct[]> {
    const response = await api.get<ApiResponse<TopProduct[]>>(
      `/sales/reports/top-products?days=${days}&limit=${limit}`
    );
    return response.data.data || [];
  },

  // Obtener alertas
  async getAlerts(): Promise<InventoryAlert[]> {
    const response = await api.get<ApiResponse<InventoryAlert[]>>(
      "/dashboard/alerts"
    );
    return response.data.data || [];
  },
};

// ==================== EXPORT DEFAULT ====================

export default api;
