import { orders } from "../config/data";

const filterOrders = (state: string, fromDate: string, toDate: string) => {
  const from = new Date(fromDate).getTime();
  const to = new Date(toDate).getTime();

  return orders.filter((order) => {
    const orderTime = new Date(order["Order Date"]).getTime();

    return (
      order.State.toLowerCase() === state.toLowerCase() &&
      orderTime >= from &&
      orderTime <= to
    );
  });
};

export const getSalesByCityService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const filtered = filterOrders(state, fromDate, toDate);

  const result: Record<string, number> = {};

  filtered.forEach((order) => {
    if (!result[order.City]) {
      result[order.City] = 0;
    }
    result[order.City] += order.Sales;
  });

  return Object.entries(result).map(([city, sales]) => ({
    city,
    sales: Number(sales.toFixed(2)),
  }));
};

export const getSalesByProductService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const filtered = filterOrders(state, fromDate, toDate);

  const result: Record<string, { name: string; sales: number }> = {};

  filtered.forEach((order) => {
    if (!result[order["Product ID"]]) {
      result[order["Product ID"]] = {
        name: order["Product Name"],
        sales: 0,
      };
    }
    result[order["Product ID"]].sales += order.Sales;
  });

  return Object.entries(result).map(([productId, data]) => ({
    productId,
    productName: data.name,
    sales: Number(data.sales.toFixed(2)),
  }));
};

export const getSalesByCategoryService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const filtered = filterOrders(state, fromDate, toDate);

  const result: Record<string, number> = {};

  filtered.forEach((order) => {
    if (!result[order.Category]) {
      result[order.Category] = 0;
    }
    result[order.Category] += order.Sales;
  });

  return Object.entries(result).map(([category, sales]) => ({
    category,
    sales: Number(sales.toFixed(2)),
  }));
};

export const getSalesBySubCategoryService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const filtered = filterOrders(state, fromDate, toDate);

  const result: Record<string, number> = {};

  filtered.forEach((order) => {
    const key = order["Sub-Category"];

    if (!result[key]) {
      result[key] = 0;
    }

    result[key] += order.Sales;
  });

  return Object.entries(result).map(([subCategory, sales]) => ({
    subCategory,
    sales: Number(sales.toFixed(2)),
  }));
};

export const getSalesBySegmentService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const filtered = filterOrders(state, fromDate, toDate);

  const result: Record<string, number> = {};

  filtered.forEach((order) => {
    const key = order.Segment;

    if (!result[key]) {
      result[key] = 0;
    }

    result[key] += order.Sales;
  });

  return Object.entries(result).map(([segment, sales]) => ({
    segment,
    sales: Number(sales.toFixed(2)),
  }));
};

export const getSalesDashboardService = (
  state: string,
  fromDate: string,
  toDate: string,
) => {
  const from = new Date(fromDate).getTime();
  const to = new Date(toDate).getTime();

  const city: Record<string, number> = {};
  const product: Record<string, { name: string; sales: number }> = {};
  const category: Record<string, number> = {};
  const subCategory: Record<string, number> = {};
  const segment: Record<string, number> = {};

  let totalSales = 0;
  let totalQuantity = 0;
  let totalProfit = 0;
  let totalDiscount = 0;
  let recordCount = 0;

  orders.forEach((order) => {
    const orderTime = new Date(order["Order Date"]).getTime();

    if (
      order.State.toLowerCase() !== state.toLowerCase() ||
      orderTime < from ||
      orderTime > to
    ) {
      return;
    }

    recordCount++;

    // Summary calculations
    totalSales += order.Sales;
    totalQuantity += order.Quantity;
    totalProfit += order.Profit;
    totalDiscount += order.Discount;

    // Group by city
    city[order.City] = (city[order.City] || 0) + order.Sales;

    // Group by product
    if (!product[order["Product ID"]]) {
      product[order["Product ID"]] = {
        name: order["Product Name"],
        sales: 0,
      };
    }
    product[order["Product ID"]].sales += order.Sales;

    // Category
    category[order.Category] = (category[order.Category] || 0) + order.Sales;

    // SubCategory
    subCategory[order["Sub-Category"]] =
      (subCategory[order["Sub-Category"]] || 0) + order.Sales;

    // Segment
    segment[order.Segment] = (segment[order.Segment] || 0) + order.Sales;
  });

  return {
    summary: {
      totalSales: Number(totalSales.toFixed(2)),
      totalQuantity,
      totalProfit: Number(totalProfit.toFixed(2)),
      averageDiscountPercent: recordCount
        ? Number(((totalDiscount / recordCount) * 100).toFixed(2))
        : 0,
    },

    salesByCity: Object.entries(city).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
    })).slice(0, 10),

    salesByProduct: Object.entries(product)
      .map(([id, data]) => ({
        productId: id,
        name: data.name,
        value: Number(data.sales.toFixed(2)),
      }))
      .slice(0, 10),

    salesByCategory: Object.entries(category).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
    })),

    salesBySubCategory: Object.entries(subCategory).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
    })).slice(0, 10),

    salesBySegment: Object.entries(segment).map(([segment, sales]) => ({
      name: segment,
      value: Number(sales.toFixed(2)),
    })),
  };
};
