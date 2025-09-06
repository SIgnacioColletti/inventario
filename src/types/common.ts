// src/types/common.ts

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = "admin" | "employee" | "viewer";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface DashboardStats {
  todaySales: {
    amount: number;
    count: number;
    change: number;
  };
  weekSales: {
    amount: number;
    count: number;
    change: number;
  };
  lowStockCount: number;
  totalProducts: number;
  topSellingProducts: {
    id: string;
    name: string;
    quantity: number;
    revenue: number;
  }[];
  recentSales: Sale[];
  alerts: InventoryAlert[];
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export interface SelectOption {
  value: string;
  label: string;
}

// Tipos para formularios
export interface FormField<T> {
  value: T;
  error?: string;
  touched: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
}

// Importaciones necesarias para los tipos que dependen de otros archivos
import { Sale } from "./sale";
import { InventoryAlert } from "./inventory";
