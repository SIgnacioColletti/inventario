// src/types/index.ts

// ==================== USER TYPES ====================
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type UserRole = "admin" | "employee" | "viewer";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  expiresIn: string;
}

// ==================== PRODUCT TYPES ====================
export interface Product {
  id: string;
  name: string;
  description?: string;
  category_id: string;
  sku: string;
  barcode?: string;
  buy_price: number;
  sell_price: number;
  min_stock: number;
  current_stock: number;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductWithCategory extends Product {
  category_name: string;
  category_description?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateProductData {
  name: string;
  description?: string;
  category_id: string;
  sku: string;
  barcode?: string;
  buy_price: number;
  sell_price: number;
  min_stock: number;
  current_stock?: number;
  image_url?: string;
}

// ==================== SALES TYPES ====================
export interface Sale {
  id: string;
  sale_number: string;
  total_amount: number;
  payment_method: PaymentMethod;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
  notes?: string;
  status: SaleStatus;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export type PaymentMethod = "cash" | "card" | "transfer" | "credit";
export type SaleStatus = "completed" | "pending" | "cancelled";

export interface SaleItem {
  id: string;
  sale_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  discount_percent: number;
  subtotal: number;
  created_at: string;
}

export interface SaleWithItems extends Sale {
  items: SaleItemWithProduct[];
  user_name: string;
}

export interface SaleItemWithProduct extends SaleItem {
  product_name: string;
  product_sku: string;
}

export interface CreateSaleRequest {
  items: {
    product_id: string;
    quantity: number;
    unit_price: number;
    discount_percent?: number;
  }[];
  payment_method: PaymentMethod;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
  notes?: string;
}

// Para el carrito de compras
export interface CartItem {
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
  stock: number;
  sku: string;
}

// ==================== INVENTORY TYPES ====================
export interface InventoryMovement {
  id: string;
  product_id: string;
  movement_type: MovementType;
  quantity: number;
  unit_price: number;
  total_amount: number;
  reference_document?: string;
  notes?: string;
  user_id: string;
  created_at: string;
}

export type MovementType = "purchase" | "sale" | "adjustment" | "return";

export interface InventoryMovementWithDetails extends InventoryMovement {
  product_name: string;
  product_sku: string;
  user_name: string;
}

export interface InventoryAlert {
  product_id: string;
  product_name: string;
  sku: string;
  current_stock: number;
  min_stock: number;
  alert_type: "low_stock" | "out_of_stock";
}

// ==================== DASHBOARD TYPES ====================
export interface DashboardStats {
  today_sales: {
    amount: number;
    count: number;
    change_percent: number;
  };
  week_sales: {
    amount: number;
    count: number;
    change_percent: number;
  };
  month_sales: {
    amount: number;
    count: number;
    change_percent: number;
  };
  low_stock_count: number;
  out_of_stock_count: number;
  total_products: number;
  total_categories: number;
}

export interface TopProduct {
  product_id: string;
  product_name: string;
  sku: string;
  quantity_sold: number;
  revenue: number;
  profit: number;
}

export interface RecentSale {
  id: string;
  sale_number: string;
  total_amount: number;
  items_count: number;
  payment_method: PaymentMethod;
  customer_name?: string;
  created_at: string;
}

// ==================== API RESPONSE TYPES ====================
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

// ==================== FORM TYPES ====================
export interface LoginFormData {
  email: string;
  password: string;
}

export interface ProductFormData {
  name: string;
  description: string;
  category_id: string;
  sku: string;
  barcode: string;
  buy_price: number;
  sell_price: number;
  min_stock: number;
  current_stock: number;
}

// ==================== FILTER TYPES ====================
export interface ProductFilters {
  category_id?: string;
  search?: string;
  low_stock?: boolean;
  is_active?: boolean;
  page?: number;
  limit?: number;
}

export interface SaleFilters {
  start_date?: string;
  end_date?: string;
  payment_method?: PaymentMethod;
  status?: SaleStatus;
  page?: number;
  limit?: number;
}
