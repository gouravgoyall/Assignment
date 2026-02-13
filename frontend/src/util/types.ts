export interface DashboardSummary {
  totalSales: number;
  totalQuantity: number;
  totalProfit: number;
  averageDiscountPercent: number;
}


interface Summary {
  totalSales: number;
  totalQuantity: number;
  totalProfit: number;
  averageDiscountPercent: number;
}

interface SalesByCity {
  city: string;
  sales: number;
}

interface SalesByProduct {
  productId: string;
  name: string;
  value: number;
}

interface SalesByCategory {
  name: string;
  value: number;
}

interface SalesBySubCategory {
   name: string;
  value: number;
}

interface SalesBySegment {
   name: string;
  value: number;
}

export interface DashboardData {
  salesByCity: SalesByCity[];
  salesByProduct: SalesByProduct[];
  salesByCategory: SalesByCategory[];
  salesBySubCategory: SalesBySubCategory[];
  salesBySegment: SalesBySegment[];
}
