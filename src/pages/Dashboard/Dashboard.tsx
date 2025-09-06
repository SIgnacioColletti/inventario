import React from "react";
import {
  TrendingUp,
  TrendingDown,
  Package,
  AlertTriangle,
  DollarSign,
  ShoppingCart,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/Card";

// Datos simulados - más adelante vendrán de la API
const mockStats = {
  todaySales: {
    amount: 4250,
    count: 12,
    change: 12,
  },
  weekSales: {
    amount: 28400,
    count: 87,
    change: 8,
  },
  lowStockCount: 7,
  totalProducts: 156,
};

const mockAlerts = [
  { id: "1", productName: "Coca Cola 500ml", currentStock: 3, minStock: 10 },
  { id: "2", productName: "Aceite de Cocina", currentStock: 2, minStock: 5 },
  { id: "3", productName: "Papel Higiénico", currentStock: 1, minStock: 8 },
];

const mockTopProducts = [
  { id: "1", name: "Coca Cola 500ml", quantity: 45, revenue: 2250 },
  { id: "2", name: "Pan de Mesa", quantity: 38, revenue: 1140 },
  { id: "3", name: "Leche Entera 1L", quantity: 32, revenue: 1600 },
  { id: "4", name: "Agua Mineral 500ml", quantity: 28, revenue: 840 },
];

const mockRecentSales = [
  { id: "1", total: 450, items: 3, time: "14:30", paymentMethod: "cash" },
  { id: "2", total: 230, items: 2, time: "14:15", paymentMethod: "card" },
  { id: "3", total: 680, items: 5, time: "13:45", paymentMethod: "transfer" },
  { id: "4", total: 120, items: 1, time: "13:30", paymentMethod: "cash" },
];

export const Dashboard: React.FC = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
    }).format(amount);
  };

  const formatTime = (time: string) => {
    return time;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Resumen de tu negocio hoy</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Ventas Hoy"
          value={formatCurrency(mockStats.todaySales.amount)}
          change={mockStats.todaySales.change}
          icon={DollarSign}
          trend="up"
        />

        <StatCard
          title="Ventas Semana"
          value={formatCurrency(mockStats.weekSales.amount)}
          change={mockStats.weekSales.change}
          icon={TrendingUp}
          trend="up"
        />

        <StatCard
          title="Stock Bajo"
          value={mockStats.lowStockCount.toString()}
          subtitle="productos"
          icon={AlertTriangle}
          trend="warning"
        />

        <StatCard
          title="Total Productos"
          value={mockStats.totalProducts.toString()}
          subtitle="en inventario"
          icon={Package}
          trend="neutral"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alertas de Stock */}
        <Card>
          <CardHeader>
            <CardTitle size="md" className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-warning-500 mr-2" />
              Alertas de Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-3 bg-warning-50 border border-warning-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-warning-800">
                      {alert.productName}
                    </p>
                    <p className="text-sm text-warning-600">
                      Solo quedan {alert.currentStock} unidades
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-warning-600">
                      Mín: {alert.minStock}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Productos Más Vendidos */}
        <Card>
          <CardHeader>
            <CardTitle size="md" className="flex items-center">
              <TrendingUp className="h-5 w-5 text-success-500 mr-2" />
              Top Productos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTopProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm mr-3">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {product.quantity} vendidos
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {formatCurrency(product.revenue)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ventas Recientes */}
        <Card>
          <CardHeader>
            <CardTitle size="md" className="flex items-center">
              <ShoppingCart className="h-5 w-5 text-primary-500 mr-2" />
              Ventas Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentSales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {formatCurrency(sale.total)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {sale.items} productos • {formatTime(sale.time)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${
                        sale.paymentMethod === "cash"
                          ? "bg-success-100 text-success-800"
                          : sale.paymentMethod === "card"
                          ? "bg-primary-100 text-primary-800"
                          : "bg-purple-100 text-purple-800"
                      }
                    `}
                    >
                      {sale.paymentMethod === "cash"
                        ? "Efectivo"
                        : sale.paymentMethod === "card"
                        ? "Tarjeta"
                        : "Transferencia"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "warning" | "neutral";
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  change,
  icon: Icon,
  trend = "neutral",
}) => {
  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-success-600";
      case "down":
        return "text-danger-600";
      case "warning":
        return "text-warning-600";
      default:
        return "text-gray-600";
    }
  };

  const getIconBgColor = () => {
    switch (trend) {
      case "up":
        return "bg-success-100 text-success-600";
      case "down":
        return "bg-danger-100 text-danger-600";
      case "warning":
        return "bg-warning-100 text-warning-600";
      default:
        return "bg-primary-100 text-primary-600";
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            {isLoading ? (
              <div className="mt-1">
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              </div>
            ) : (
              <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            )}
            {change !== undefined && change !== null && !isLoading && (
              <div className={`flex items-center mt-2 ${getTrendColor()}`}>
                {trend === "up" ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : trend === "down" ? (
                  <TrendingDown className="h-4 w-4 mr-1" />
                ) : null}
                <span className="text-sm font-medium">
                  {change > 0 ? "+" : ""}
                  {change}% vs anterior
                </span>
              </div>
            )}
          </div>
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconBgColor()}`}
          >
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Icon className="h-6 w-6" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
