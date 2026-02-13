import { orders } from "../config/data";

export const getOrderDatesByStateService = (state: string): string[] => {
  const filteredOrders = orders.filter(
    (order) => order.State.toLowerCase() === state.toLowerCase()
  );

  const uniqueDates = Array.from(
    new Set(filteredOrders.map((order) => order["Order Date"]))
  ).sort((a, b) => a.localeCompare(b));

  return uniqueDates;
};
