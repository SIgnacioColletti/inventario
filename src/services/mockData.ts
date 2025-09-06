// src/services/mockData.ts
// Datos temporales para probar el frontend sin backend

import {
  User,
  DashboardStats,
  ProductWithCategory,
  TopProduct,
  RecentSale,
  InventoryAlert,
  Category,
} from "../types";

// Usuario mock para testing
export const mockUser: User = {
  id: "1",
  email: "admin@test.com",
  name: "Administrador Test",
  role: "admin",
  is_active: true,
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

// Estadísticas mock para dashboard
export const mockDashboardStats: DashboardStats = {
  today_sales: {
    amount: 4250,
    count: 12,
    change_percent: 12.5,
  },
  week_sales: {
    amount: 28400,
    count: 87,
    change_percent: 8.3,
  },
  month_sales: {
    amount: 125600,
    count: 340,
    change_percent: 15.2,
  },
  low_stock_count: 7,
  out_of_stock_count: 3,
  total_products: 156,
  total_categories: 8,
};

// Categorías mock
export const mockCategories: Category[] = [
  {
    id: "1",
    name: "Bebidas",
    description: "Bebidas y refrescos",
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Snacks",
    description: "Aperitivos y golosinas",
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "3",
    name: "Lácteos",
    description: "Productos lácteos",
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "4",
    name: "Panadería",
    description: "Pan y productos de panadería",
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "5",
    name: "Limpieza",
    description: "Productos de limpieza",
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

// Productos mock
export const mockProducts: ProductWithCategory[] = [
  {
    id: "1",
    name: "Coca Cola 500ml",
    description: "Refresco de cola 500ml",
    category_id: "1",
    category_name: "Bebidas",
    sku: "BEB001",
    barcode: "7790895001012",
    buy_price: 80,
    sell_price: 120,
    min_stock: 20,
    current_stock: 50,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Agua Mineral 500ml",
    description: "Agua mineral natural 500ml",
    category_id: "1",
    category_name: "Bebidas",
    sku: "BEB002",
    barcode: "7790895001029",
    buy_price: 50,
    sell_price: 80,
    min_stock: 30,
    current_stock: 100,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "3",
    name: "Papas Fritas Clásicas",
    description: "Papas fritas sabor clásico 150g",
    category_id: "2",
    category_name: "Snacks",
    sku: "SNK001",
    barcode: "7790895002012",
    buy_price: 100,
    sell_price: 160,
    min_stock: 25,
    current_stock: 40,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "4",
    name: "Alfajor Triple",
    description: "Alfajor de chocolate triple",
    category_id: "2",
    category_name: "Snacks",
    sku: "SNK002",
    barcode: "7790895002029",
    buy_price: 120,
    sell_price: 180,
    min_stock: 20,
    current_stock: 8, // Stock bajo
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "5",
    name: "Leche Entera 1L",
    description: "Leche entera pasteurizada 1 litro",
    category_id: "3",
    category_name: "Lácteos",
    sku: "LAC001",
    barcode: "7790895003012",
    buy_price: 200,
    sell_price: 280,
    min_stock: 15,
    current_stock: 30,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "6",
    name: "Yogurt Natural",
    description: "Yogurt natural sin azúcar 200g",
    category_id: "3",
    category_name: "Lácteos",
    sku: "LAC002",
    barcode: "7790895003029",
    buy_price: 80,
    sell_price: 130,
    min_stock: 20,
    current_stock: 0, // Sin stock
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

// Top productos mock
export const mockTopProducts: TopProduct[] = [
  {
    product_id: "1",
    product_name: "Coca Cola 500ml",
    sku: "BEB001",
    quantity_sold: 45,
    revenue: 5400,
    profit: 1800,
  },
  {
    product_id: "2",
    product_name: "Agua Mineral 500ml",
    sku: "BEB002",
    quantity_sold: 38,
    revenue: 3040,
    profit: 1140,
  },
  {
    product_id: "3",
    product_name: "Papas Fritas Clásicas",
    sku: "SNK001",
    quantity_sold: 32,
    revenue: 5120,
    profit: 1920,
  },
  {
    product_id: "5",
    product_name: "Leche Entera 1L",
    sku: "LAC001",
    quantity_sold: 28,
    revenue: 7840,
    profit: 2240,
  },
  {
    product_id: "4",
    product_name: "Alfajor Triple",
    sku: "SNK002",
    quantity_sold: 25,
    revenue: 4500,
    profit: 1500,
  },
];

// Ventas recientes mock
export const mockRecentSales: RecentSale[] = [
  {
    id: "1",
    sale_number: "VTA-20241207-000001",
    total_amount: 450,
    items_count: 3,
    payment_method: "cash",
    customer_name: "Cliente Test 1",
    created_at: "2024-12-07T14:30:00Z",
  },
  {
    id: "2",
    sale_number: "VTA-20241207-000002",
    total_amount: 230,
    items_count: 2,
    payment_method: "card",
    created_at: "2024-12-07T14:15:00Z",
  },
  {
    id: "3",
    sale_number: "VTA-20241207-000003",
    total_amount: 680,
    items_count: 5,
    payment_method: "transfer",
    customer_name: "Cliente Test 2",
    created_at: "2024-12-07T13:45:00Z",
  },
  {
    id: "4",
    sale_number: "VTA-20241207-000004",
    total_amount: 120,
    items_count: 1,
    payment_method: "cash",
    created_at: "2024-12-07T13:30:00Z",
  },
];

// Alertas de stock mock
export const mockAlerts: InventoryAlert[] = [
  {
    product_id: "4",
    product_name: "Alfajor Triple",
    sku: "SNK002",
    current_stock: 8,
    min_stock: 20,
    alert_type: "low_stock",
  },
  {
    id: "6",
    product_name: "Yogurt Natural",
    sku: "LAC002",
    current_stock: 0,
    min_stock: 20,
    alert_type: "out_of_stock",
  },
];

// Función para simular delay de red
export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
